class PosVec {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    
    add(pos_vec) {
        this.x += pos_vec.x;
        this.y += pos_vec.y;
    }
}

class AngVec {
    constructor(angle, len) {
        this.angle = angle;
        this.len = len;
    }

    to_PosVec() {
        return new PosVec(
            cos(radians(this.angle)) * this.len,
            sin(radians(this.angle)) * this.len);
    }
}