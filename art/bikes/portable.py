"""Make stand-alone, redistributable copies of the three generated studio files.
Usage in Blender background mode: -P portable.py -- <master folder> <new folder>
"""
from pathlib import Path
import bpy
import hashlib
import sys
sys.path.insert(0,str(Path(__file__).parent))
from audit import audit

source,destination=[Path(p).resolve() for p in sys.argv[sys.argv.index('--')+1:]]
assert bpy.app.background and source!=destination and not bpy.data.filepath
destination.mkdir(exist_ok=True,parents=True)
for name in ['KTM-500-EXC-Violet','YZ450F-429-Works','Beta-RR-125-555-Works']:
    path=source/name/(name+'.blend')
    out=destination/path.name
    assert path.is_file() and not out.exists(),str(out)
    bpy.ops.wm.open_mainfile(filepath=str(path),load_ui=True,use_scripts=False)
    assert not bpy.data.libraries and not bpy.data.texts
    bpy.context.preferences.filepaths.save_version=0
    bpy.context.scene.render.filepath='//Studio/'
    # Appending a data-block leaves a weak source reference even after the
    # library is unlinked. It is not required for opening or rendering.
    for block in bpy.data.user_map():
        weak=block.library_weak_reference
        if weak:
            base=Path(weak.filepath).name
            # Blender writes fixed-size path buffers. Clear the unused tail too.
            weak.filepath='//'+'_'*220
            weak.filepath='//Reference/'+base
    for screen in bpy.data.screens:
        for area in screen.areas:
            for space in area.spaces:
                if space.type=='FILE_BROWSER' and space.params:
                    space.params.directory=b'//'+b'_'*220
                    space.params.directory=b'//Textures/'
    expected={}
    for image in bpy.data.images:
        if image.source!='FILE' or not image.users:
            continue
        assert image.packed_file and len(image.packed_files)==1
        data=bytes(image.packed_file.data)
        expected[image.name]=hashlib.sha256(data).digest()
        # The path in ImagePackedFile is independent of the image path.
        # Repack the same bytes from RAM so neither stores an author directory.
        suffix=Path(image.filepath).suffix.lower()
        base=Path(image.name).stem if Path(image.name).suffix.lower()==suffix else image.name
        image.unpack(method='REMOVE')
        safe_name='//Textures/'+bpy.path.clean_name(base)+suffix
        image.filepath_raw='//'+'_'*220
        image.filepath_raw=safe_name
        image.pack(data=data,data_len=len(data))
        entry=image.packed_files[0]
        if not entry.is_property_readonly('filepath'):
            entry.filepath='//'+'_'*220
            entry.filepath=safe_name
    bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True,relative_remap=False)
    result=audit(out)
    assert not result['missing'] and not result['scaled']
    assert all(not block.library_weak_reference or
               block.library_weak_reference.filepath.replace('\\','/').startswith('//Reference/')
               for block in bpy.data.user_map())
    for key,sha in expected.items():
        img=bpy.data.images[key]
        assert img.filepath.replace('\\','/').startswith('//Textures/')
        assert img.packed_files[0].filepath.replace('\\','/').startswith('//Textures/')
        assert hashlib.sha256(img.packed_file.data).digest()==sha
    print('PORTABLE',name,len(expected),'textures,',result['triangles'],'triangles',flush=True)
