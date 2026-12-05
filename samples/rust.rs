use std::collections::HashMap;
// comment
/// Documentation.
#[derive(Debug, Clone)]
pub struct Point<T> {
    x: T,
}

impl<T: Copy> Point<T> {
    pub fn new(x: T) -> Self {
        Self { x }
    }
}

fn main() {
    let mut map: HashMap<&str, i32> = HashMap::new();
    map.insert("a", 0x1F + 2_000);
    let s = format!("{} and {:?}", 'c', None::<u8>);
    if let Some(v) = map.get("a") {
        println!("{v} {}", s.len());
    }
}
