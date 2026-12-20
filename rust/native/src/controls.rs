//! State shared between the real window, headless GPU checks and input tests.
//! No window or wall clock is needed to reproduce a sequence of controls.
use crate::{
    catalog::{self, Model},
    run::{Clock, Road, Run},
};
use hazer_sim::bike::Controls;
use std::collections::{HashSet, VecDeque};
use tao::keyboard::KeyCode::{self, *};

#[derive(PartialEq, Eq, Clone, Copy, Debug)]
pub enum Mode {
    Ready,
    Running,
    Paused,
}

#[derive(PartialEq, Eq, Clone, Copy, Debug)]
pub enum Action {
    None,
    Fullscreen,
    Exit,
}

/// Two seconds per division at 20 samples/s.
pub const SAMPLES: usize = 161;
pub struct Bench {
    pub models: Vec<Model>,
    pub index: usize,
    pub tuned: bool,
    pub mode: Mode,
    pub run: Run,
    pub history: VecDeque<[f32; 2]>,
    pub focused: bool,
    pub shiftlock: bool,
    pub capture_error: bool,
    keys: HashSet<KeyCode>,
    clock: Clock,
}
impl Bench {
    pub fn new() -> Self {
        let models = catalog::load();
        let run = Run::new(&models[0], Road::default());
        Self {
            models,
            index: 0,
            tuned: false,
            mode: Mode::Ready,
            run,
            history: VecDeque::with_capacity(SAMPLES),
            focused: false,
            shiftlock: true,
            capture_error: false,
            clock: Clock::default(),
            keys: HashSet::new(),
        }
    }
    pub fn model(&self) -> &Model {
        Self::config(&self.models[self.index], self.tuned)
    }
    fn config(base: &Model, sport: bool) -> &Model {
        if sport {
            base.sport.as_deref().unwrap_or(base)
        } else {
            base
        }
    }
    pub fn capture(&self) -> bool {
        self.focused && self.shiftlock && self.mode == Mode::Running
    }
    fn clear(&mut self) {
        self.keys.clear();
        self.clock.reset();
        self.run.bike.want = 0.;
    }
    pub fn pause(&mut self) {
        self.clear();
        if self.mode == Mode::Running {
            self.mode = Mode::Paused;
        }
    }
    pub fn focus(&mut self, on: bool) {
        if !on {
            self.pause();
        }
        self.focused = on;
    }
    pub fn reset(&mut self) {
        self.clear();
        self.mode = Mode::Ready;
        self.history.clear();
        self.run = Run::new(self.model(), Road::default());
    }
    pub fn select(&mut self, delta: isize) {
        let size = self.models.len() as isize;
        self.index = (self.index as isize + delta).rem_euclid(size) as usize;
        self.tuned = false;
        self.reset();
    }
    pub fn toggle_kit(&mut self) {
        if self.models[self.index].sport.is_some() {
            self.tuned = !self.tuned;
            self.reset();
        }
    }
    pub fn resume(&mut self) {
        if self.focused {
            self.mode = Mode::Running;
            self.clock.reset();
        }
    }
    pub fn key(&mut self, key: KeyCode, pressed: bool, repeat: bool, alt: bool) -> Action {
        if !pressed {
            self.keys.remove(&key);
            return Action::None;
        }
        if !self.focused || repeat || !self.keys.insert(key) {
            return Action::None;
        }
        // A system key message can precede the platform modifier update.
        let alt = alt || self.keys.contains(&AltLeft) || self.keys.contains(&AltRight);
        match key {
            F11 => return Action::Fullscreen,
            F4 if alt => return Action::Exit,
            Enter | NumpadEnter if alt => return Action::Fullscreen,
            Escape => {
                self.shiftlock = false;
                self.capture_error = false;
            }
            KeyL => {
                self.shiftlock = !self.shiftlock;
                self.capture_error = false;
            }
            KeyP | Enter | NumpadEnter if self.run.bike.crash > 0. => self.reset(),
            KeyP => {
                if self.mode == Mode::Running {
                    self.pause();
                } else {
                    self.resume();
                }
            }
            KeyR => self.reset(),
            PageUp => self.select(-1),
            PageDown => self.select(1),
            ArrowLeft if self.mode != Mode::Running => self.select(-1),
            ArrowRight if self.mode != Mode::Running => self.select(1),
            KeyE => self.toggle_kit(),
            Enter | NumpadEnter if self.mode != Mode::Running => self.resume(),
            _ if self.mode == Mode::Paused => {
                self.keys.remove(&key);
            }
            KeyW if self.mode == Mode::Ready => self.resume(),
            KeyG if self.model().setup.auto == 0. => {
                self.run.bike.man = 1. - self.run.bike.man;
                self.run.bike.want = 0.;
            }
            Enter | NumpadEnter | ShiftRight => {
                let model = Self::config(&self.models[self.index], self.tuned);
                self.run
                    .shift(model, if key == ShiftRight { -1. } else { 1. });
            }
            _ => {}
        }
        Action::None
    }
    pub fn input(&self) -> Controls {
        if self.mode != Mode::Running || !self.focused {
            return Controls::default();
        }
        let held = |key| self.keys.contains(&key);
        Controls {
            gas: held(KeyW) as u8 as f64,
            brake: held(KeyS) as u8 as f64,
            rear: held(Space) as u8 as f64,
            scrape: held(KeyV) as u8 as f64,
            steer: ((held(KeyD) || held(ArrowRight)) as i8 - (held(KeyA) || held(ArrowLeft)) as i8)
                as f64,
            body: ((held(ShiftLeft) || held(ArrowDown)) as i8 - held(ArrowUp) as i8) as f64,
        }
    }
    pub fn advance(&mut self, dt: f64) {
        if self.mode != Mode::Running || !self.focused {
            return;
        }
        let input = self.input();
        let model = Self::config(&self.models[self.index], self.tuned);
        for _ in 0..self.clock.steps(dt) {
            self.run.tick(model, input);
            if self.run.ticks.is_multiple_of(6) {
                if self.history.len() == SAMPLES {
                    self.history.pop_front();
                }
                let b = &self.run.bike;
                self.history
                    .push_back([(b.P - b.Ps).to_degrees() as f32, b.lean.to_degrees() as f32]);
            }
        }
        if self.run.bike.crash > 2.5 {
            self.pause();
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn press(b: &mut Bench, k: KeyCode) {
        b.key(k, true, false, false);
    }
    fn tap(b: &mut Bench, k: KeyCode) {
        press(b, k);
        b.key(k, false, false, false);
    }
    #[test]
    fn focus_loss_clears_input_until_explicit_resume() {
        let mut b = Bench::new();
        b.focus(true);
        press(&mut b, KeyW);
        press(&mut b, ShiftLeft);
        assert!(b.capture() && b.input().body > 0.);
        b.advance(0.01);
        let ticks = b.run.ticks;
        b.focus(false);
        assert!(!b.capture());
        b.advance(1.);
        b.focus(true);
        press(&mut b, KeyW);
        b.advance(2.);
        assert_eq!(b.run.ticks, ticks);
        tap(&mut b, Enter);
        assert!(b.capture());
        assert_eq!(b.input().gas + b.input().body, 0.);
        b.advance(1. / 120.);
        assert_eq!(b.run.ticks, ticks + 1);
        tap(&mut b, Escape);
        assert!(!b.capture());
        tap(&mut b, KeyL);
        assert!(b.capture());
        tap(&mut b, KeyP);
        assert!(!b.capture());
    }
    #[test]
    fn shortcuts_do_not_shift_gears_or_toggle_twice() {
        let mut b = Bench::new();
        b.focus(true);
        press(&mut b, KeyW);
        assert_eq!(b.key(Enter, true, false, true), Action::Fullscreen);
        assert_eq!(b.key(Enter, true, true, true), Action::None);
        assert_eq!(b.run.bike.want, 0.);
        b.key(Enter, false, false, false);
        press(&mut b, AltLeft);
        assert_eq!(b.key(Enter, true, false, false), Action::Fullscreen);
        b.key(AltLeft, false, false, false);
        assert_eq!(b.run.bike.want, 0.);
        assert_eq!(b.key(F11, true, false, false), Action::Fullscreen);
        assert_eq!(b.key(F4, true, false, true), Action::Exit);
        press(&mut b, ArrowLeft);
        assert_eq!(b.index, 0);
        assert_eq!(b.input().steer, -1.);
        tap(&mut b, KeyR);
        assert_eq!(b.mode, Mode::Ready);
        tap(&mut b, ArrowLeft);
        assert_eq!(b.index, b.models.len() - 1);
        tap(&mut b, ArrowRight);
        assert_eq!(b.index, 0);
    }
    #[test]
    fn both_exhausts_run_on_the_same_slot() {
        let mut b = Bench::new();
        b.focus(true);
        let mut kits = 0;
        for i in 0..b.models.len() {
            let ps = b.model().ps;
            let tune = b.model().sport.is_some();
            tap(&mut b, KeyE);
            assert_eq!(b.model().ps > ps, tune);
            assert_eq!(b.index, i);
            if tune {
                kits += 1;
            }
            press(&mut b, KeyW);
            for _ in 0..60 {
                b.advance(1. / 60.);
            }
            assert!(b.run.speed() > 0. && b.run.ticks == 120);
            assert_eq!(b.history.len(), 20);
            tap(&mut b, PageDown);
            assert!(!b.tuned && b.history.is_empty());
        }
        assert_eq!(kits, 2);
        assert_eq!(b.index, 0);
    }
}
