import dog_i from './Dog_Idle.png'
import dog_w from './Dog_Walk.png'
import capy_i from './capybara_idle.png'
import capy_w from './capybara_walk.png'
import cat_i from './Cat_idle.png'
import cat_w from './Cat_walk.png'
import frog_i from './frog_idle.png'
import frog_w from './frog_walk.png'
import shroom_i from './shroom_idle.png'
import shroom_w from './shroom_walk.png'

// src = sprite src, di = dimensions, fs = total frames, ds = default scale
const Smeta = (src, di, fs, ds) => ({src, di, fs, ds})
const c = 48
const ds = .3


export default {
    dog : {
        i: Smeta(dog_i, c, 4, ds),
        w: Smeta(dog_w, c, 6, ds)
    },
    capy : {
        i: Smeta(capy_i, 64, 8, .4),
        w: Smeta(capy_w, 64, 8, .4)
    },
    cat : {
        i: Smeta(cat_i, c, 4, ds),
        w: Smeta(cat_w, c, 6, ds)
    },
    frog : {
        i: Smeta(frog_i, c, 8, ds),
        w: Smeta(frog_w, c, 7, ds)
    },
    shroom : {
        i: Smeta(shroom_i, c, 9, ds),
        w: Smeta(shroom_w, c, 4, ds)
    }
}