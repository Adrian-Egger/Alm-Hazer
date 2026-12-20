struct Gui {
    @builtin(position) pos: vec4f,
    @location(0) uv: vec2f,
    @location(1) tint: vec4f,
    @location(2) @interpolate(flat) kind: u32,
}

@group(0) @binding(0) var motorcycles: texture_2d<f32>;
@group(0) @binding(1) var letters: texture_2d<f32>;
@group(0) @binding(2) var linear_sampler: sampler;

@vertex
fn vert(@location(0) xy: vec2f, @location(1) uv: vec2f,
        @location(2) tint: vec4f, @location(3) kind: f32) -> Gui {
    return Gui(vec4f(xy,0.,1.),uv,tint,u32(kind));
}

fn shade(input: Gui) -> vec4f {
    let uv = input.uv;
    let dx = fwidth(uv);
    let radius = length(uv * 2. - 1.);
    let softness = max(0.001,dx.x);
    var c = input.tint;
    switch input.kind {
        case 1u: {
            c *= textureSampleLevel(motorcycles,linear_sampler,uv,0.);
        }
        case 2u: {
            // Integrate small glyphs over the pixel, even at 720p.
            let d = dx * .245;
            let v = vec2f(d.x,-d.y);
            let coverage = textureSampleLevel(letters,linear_sampler,uv-d,0.).a
                         + textureSampleLevel(letters,linear_sampler,uv+d,0.).a
                         + textureSampleLevel(letters,linear_sampler,uv-v,0.).a
                         + textureSampleLevel(letters,linear_sampler,uv+v,0.).a;
            c.a *= coverage * .25;
        }
        case 3u: { c.a *= pow(max(1. - radius*radius,0.),3.); }
        case 4u: { c.a *= 1. - smoothstep(1.-softness,1.+softness,radius); }
        default: {}
    }
    return c;
}

@fragment
fn srgb(input: Gui) -> @location(0) vec4f {
    let c = shade(input);
    let linear = select(pow((c.rgb+.055)/1.055,vec3f(2.4)),c.rgb/12.92,c.rgb<=vec3f(.04045));
    return vec4f(linear,c.a);
}

@fragment
fn display_space(input: Gui) -> @location(0) vec4f {
    return shade(input);
}
