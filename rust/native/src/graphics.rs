//! The swapchain and the off-screen test target use the very same shader,
//! texture atlases, alpha blending, vertex builder and submission path.
use crate::{Result, draw::Vertex};
use std::io::Cursor;
use wgpu::{
    self as gpu,
    util::{DeviceExt, TextureDataOrder},
};

pub struct Graphics {
    pub device: gpu::Device,
    pub queue: gpu::Queue,
    pub info: gpu::AdapterInfo,
    pub format: gpu::TextureFormat,
    pipeline: gpu::RenderPipeline,
    group: gpu::BindGroup,
    vertices: gpu::Buffer,
    samples: u32,
    msaa: Option<(u32, u32, gpu::TextureView)>,
}

pub fn instance() -> gpu::Instance {
    let mut desc = gpu::InstanceDescriptor::new_without_display_handle();
    desc.backends = match std::env::var("ALM_GPU").as_deref() {
        Ok("dx12") => gpu::Backends::DX12,
        Ok("vulkan") => gpu::Backends::VULKAN,
        _ => gpu::Backends::DX12 | gpu::Backends::VULKAN,
    };
    gpu::Instance::new(desc)
}

fn atlas(
    device: &gpu::Device,
    queue: &gpu::Queue,
    data: &[u8],
    name: &str,
    dims: [u32; 2],
) -> Result<gpu::TextureView> {
    let mut reader = png::Decoder::new(Cursor::new(data)).read_info()?;
    let mut pixels = vec![0; reader.output_buffer_size().ok_or("Atlas zu groß")?];
    let cfg = reader.next_frame(&mut pixels)?;
    if [cfg.width, cfg.height] != dims
        || cfg.color_type != png::ColorType::Rgba
        || cfg.bit_depth != png::BitDepth::Eight
    {
        return Err(format!("Bildformat von {name} überprüfen").into());
    }
    let tex = device.create_texture_with_data(
        queue,
        &gpu::TextureDescriptor {
            label: Some(name),
            size: gpu::Extent3d {
                width: cfg.width,
                height: cfg.height,
                depth_or_array_layers: 1,
            },
            mip_level_count: 1,
            sample_count: 1,
            dimension: gpu::TextureDimension::D2,
            format: gpu::TextureFormat::Rgba8Unorm,
            usage: gpu::TextureUsages::TEXTURE_BINDING,
            view_formats: &[],
            texture_binding_view_dimension: None,
        },
        TextureDataOrder::LayerMajor,
        &pixels,
    );
    Ok(tex.create_view(&Default::default()))
}

impl Graphics {
    pub async fn new(
        instance: &gpu::Instance,
        surface: Option<&gpu::Surface<'_>>,
    ) -> Result<(Self, Option<gpu::SurfaceConfiguration>)> {
        let adapter = instance
            .request_adapter(&gpu::RequestAdapterOptions {
                power_preference: gpu::PowerPreference::HighPerformance,
                compatible_surface: surface,
                ..Default::default()
            })
            .await?;
        let info = adapter.get_info();
        let (device, queue) = adapter
            .request_device(&gpu::DeviceDescriptor {
                label: Some("Alm Hazer"),
                ..Default::default()
            })
            .await?;
        let config = if let Some(view) = surface {
            let mut cfg = view
                .get_default_config(&adapter, 1280, 720)
                .ok_or("Fensterformat nicht verfügbar")?;
            cfg.present_mode = gpu::PresentMode::AutoVsync;
            Some(cfg)
        } else {
            None
        };
        let format = config
            .as_ref()
            .map(|s| s.format)
            .unwrap_or(gpu::TextureFormat::Rgba8UnormSrgb);
        let validation = device.push_error_scope(gpu::ErrorFilter::Validation);
        let shader = device.create_shader_module(gpu::ShaderModuleDescriptor {
            label: Some("Instrumente"),
            source: gpu::ShaderSource::Wgsl(include_str!("flat.wgsl").into()),
        });
        if let Some(error) = validation.pop().await {
            let report = shader.get_compilation_info().await;
            let messages = report
                .messages
                .into_iter()
                .map(|m| m.message)
                .collect::<Vec<_>>()
                .join("\n");
            return Err(format!("{error}\n{messages}").into());
        }
        let validation = device.push_error_scope(gpu::ErrorFilter::Validation);
        let aa = adapter
            .get_texture_format_features(format)
            .flags
            .sample_count_supported(4);
        let samples = if aa { 4 } else { 1 };
        let pipeline=device.create_render_pipeline(&gpu::RenderPipelineDescriptor{
            label:Some("Prüfstand"), layout:None,
            vertex:gpu::VertexState{
                module:&shader,entry_point:Some("vert"),compilation_options:Default::default(),
                buffers:&[Some(gpu::VertexBufferLayout{
                    array_stride:size_of::<Vertex>() as u64,
                    step_mode:gpu::VertexStepMode::Vertex,
                    attributes:&gpu::vertex_attr_array![0=>Float32x2,1=>Float32x2,2=>Float32x4,3=>Float32],
                })],
            },
            primitive:gpu::PrimitiveState::default(),depth_stencil:None,
            multisample:gpu::MultisampleState{count:samples,..Default::default()},
            fragment:Some(gpu::FragmentState{
                module:&shader,
                entry_point:Some(if matches!(format,gpu::TextureFormat::Rgba8UnormSrgb|gpu::TextureFormat::Bgra8UnormSrgb){"srgb"}else{"display_space"}),
                compilation_options:Default::default(),
                targets:&[Some(gpu::ColorTargetState{
                    format,blend:Some(gpu::BlendState::ALPHA_BLENDING),
                    write_mask:gpu::ColorWrites::ALL,
                })]
            }),
            multiview_mask:None,cache:None
        });
        if let Some(error) = validation.pop().await {
            return Err(error.into());
        }
        let bike = atlas(
            &device,
            &queue,
            include_bytes!("../assets/bikes.png"),
            "Bikes",
            [4096, 3200],
        )?;
        let font = atlas(
            &device,
            &queue,
            include_bytes!("../assets/type.png"),
            "Barlow",
            [2048, 2048],
        )?;
        let sampler = device.create_sampler(&gpu::SamplerDescriptor {
            mag_filter: gpu::FilterMode::Linear,
            min_filter: gpu::FilterMode::Linear,
            ..Default::default()
        });
        let group = device.create_bind_group(&gpu::BindGroupDescriptor {
            label: Some("Bilder"),
            layout: &pipeline.get_bind_group_layout(0),
            entries: &[
                gpu::BindGroupEntry {
                    binding: 0,
                    resource: gpu::BindingResource::TextureView(&bike),
                },
                gpu::BindGroupEntry {
                    binding: 1,
                    resource: gpu::BindingResource::TextureView(&font),
                },
                gpu::BindGroupEntry {
                    binding: 2,
                    resource: gpu::BindingResource::Sampler(&sampler),
                },
            ],
        });
        let vertices = device.create_buffer(&gpu::BufferDescriptor {
            label: Some("2D"),
            size: 512 * 1024,
            usage: gpu::BufferUsages::VERTEX | gpu::BufferUsages::COPY_DST,
            mapped_at_creation: false,
        });
        Ok((
            Self {
                device,
                queue,
                info,
                format,
                pipeline,
                group,
                vertices,
                samples,
                msaa: None,
            },
            config,
        ))
    }
    pub fn render(&mut self, target: &gpu::Texture, vertices: &[Vertex]) {
        let texture_view = target.create_view(&Default::default());
        let (width, height) = (target.width(), target.height());
        if self.samples > 1
            && self
                .msaa
                .as_ref()
                .is_none_or(|(w, h, _)| (*w, *h) != (width, height))
        {
            let ms = self.device.create_texture(&gpu::TextureDescriptor {
                label: Some("Kantenglättung"),
                size: gpu::Extent3d {
                    width,
                    height,
                    depth_or_array_layers: 1,
                },
                mip_level_count: 1,
                sample_count: self.samples,
                dimension: gpu::TextureDimension::D2,
                format: self.format,
                usage: gpu::TextureUsages::RENDER_ATTACHMENT,
                view_formats: &[],
                texture_binding_view_dimension: None,
            });
            self.msaa = Some((width, height, ms.create_view(&Default::default())));
        }
        let (view, resolve_target, store) = match &self.msaa {
            Some((_, _, ms)) => (ms, Some(&texture_view), gpu::StoreOp::Discard),
            None => (&texture_view, None, gpu::StoreOp::Store),
        };
        let data = bytemuck::cast_slice(vertices);
        if self.vertices.size() < data.len() as u64 {
            self.vertices = self.device.create_buffer(&gpu::BufferDescriptor {
                label: Some("2D"),
                size: data.len().next_power_of_two() as u64,
                usage: gpu::BufferUsages::VERTEX | gpu::BufferUsages::COPY_DST,
                mapped_at_creation: false,
            });
        }
        self.queue.write_buffer(&self.vertices, 0, data);
        let mut encoder = self.device.create_command_encoder(&Default::default());
        {
            let mut pass = encoder.begin_render_pass(&gpu::RenderPassDescriptor {
                label: Some("Instrumente"),
                color_attachments: &[Some(gpu::RenderPassColorAttachment {
                    view,
                    resolve_target,
                    depth_slice: None,
                    ops: gpu::Operations {
                        load: gpu::LoadOp::Clear(gpu::Color {
                            r: 0.0024,
                            g: 0.0048,
                            b: 0.008,
                            a: 1.,
                        }),
                        store,
                    },
                })],
                ..Default::default()
            });
            pass.set_pipeline(&self.pipeline);
            pass.set_bind_group(0, &self.group, &[]);
            pass.set_vertex_buffer(0, self.vertices.slice(..data.len() as u64));
            pass.draw(0..vertices.len() as u32, 0..1);
        }
        self.queue.submit([encoder.finish()]);
    }
    pub fn wait(&self) -> Result<()> {
        self.device.poll(gpu::PollType::wait_indefinitely())?;
        Ok(())
    }
}
