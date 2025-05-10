let rebotes = 0;
class Bola {
    constructor() {
        this.r = 3;
        this.pos = new PosVec(0, 0);
        const velocitat_inicial = 1;
        this.force = new AngVec(this.randomAngle(), velocitat_inicial);
    }

    randomAngle() {
        let angleSortida = random(-40, 40);
        if (Math.round(Math.random()) == 1) angleSortida += 180;
        return angleSortida;
    }

    move() {
        this.pos.add(this.force.to_PosVec());
        this.colissio();
    }

    colissio() {
        const x = this.pos.x;
        const y = this.pos.y;

        if (x < -50 + this.r && (y > playerL.y && y < playerL.y + player_len)) {
            this.force.angle = reflectar(0, this.force.angle);
            this.incress_speed();
        }
        else if (x > 50 + this.r - player_width && (y > playerR.y && y < playerR.y + player_len)) {
            this.force.angle = reflectar(180, this.force.angle);
            this.incress_speed();
        }
        else if (y > 50 - this.r || y < -50 + this.r) {
            this.force.angle = reflectar(270, this.force.angle);
            this.incress_speed();
        }

        function reflectar(paret_a, a) {
            rebotes += 1;
            return 180 - paret_a - (a + paret_a);
        }
    }

    incress_speed() {
        const acceleracio = 0.01;
        this.force.len += acceleracio;
    }
}
