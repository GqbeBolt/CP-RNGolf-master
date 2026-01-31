class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    init() {
        // useful variables
        this.SHOT_VELOCITY_X = 200;
        this.SHOT_VELOCITY_Y_MIN = 700;
        this.SHOT_VELOCITY_Y_MAX = 1100;
        this.shots = 0;
        this.amtIn = 0;
        this.ratio = 0;
    }

    preload() {
        this.load.path = './assets/img/'
        this.load.image('grass', 'grass.jpg')
        this.load.image('cup', 'cup.jpg')
        this.load.image('ball', 'ball.png')
        this.load.image('wall', 'wall.png')
        this.load.image('oneway', 'one_way_wall.png')
    }

    create() {
        // add background grass
        this.grass = this.add.image(0, 0, 'grass').setOrigin(0)

        // add cup
        this.cup = this.physics.add.sprite(width/2, height/10, "cup");
        this.cup.body.setCircle(this.cup.width/4);
        this.cup.body.setOffset(this.cup.width/4);
        this.cup.body.setImmovable(true);

        // add ball
        this.ball = this.physics.add.sprite(width/2, height - height/10, "ball");
        this.ball.body.setCircle(this.ball.width/2);
        this.ball.body.setCollideWorldBounds(true);
        this.ball.body.setBounce(0.5);
        this.ball.body.setDamping(true).setDrag(0.5);

        // add walls
        let wallA = this.physics.add.sprite(0, height/4, "wall");
        wallA.setX(Phaser.Math.Between(wallA.width/2, width - wallA.width/2));
        wallA.body.setImmovable(true);
       
        let wallB = this.physics.add.sprite(0, height/2, "wall");
        wallB.setX(Phaser.Math.Between(wallB.width/2, width - wallB.width/2));
        wallB.body.setBounce(1);
        wallB.body.setCollideWorldBounds(true);
        wallB.body.setVelocityX(200);
        wallB.body.setImmovable(true);

        this.walls = this.add.group([wallA, wallB]);

        // add one-way
        this.oneWay = this.physics.add.sprite(width / 2, height/4 * 3, "oneway");
        this.oneWay.setX(Phaser.Math.Between(this.oneWay.width / 2, width-this.oneWay.width / 2));
        this.oneWay.body.setImmovable(true);
        this.oneWay.body.checkCollision.down = false;

        // add pointer input
        this.input.on("pointerdown", (pointer) => {
            let shotDirectionX = pointer.x <= this.ball.x ? 1 : -1;
            let shotDirectionY = pointer.y <= this.ball.y ? 1 : -1;
            this.ball.body.setVelocityX(Phaser.Math.Between(0, this.SHOT_VELOCITY_X) * shotDirectionX);
            this.ball.body.setVelocityY(Phaser.Math.Between(this.SHOT_VELOCITY_Y_MIN, this.SHOT_VELOCITY_Y_MAX) * shotDirectionY);
            this.shots++;
            this.ratio = this.amtIn/this.shots;
        })

        // cup/ball collision
        this.physics.add.collider(this.ball, this.cup, (ball, cup) => {
            ball.setVelocityX(0);
            ball.setVelocityY(0);
            ball.setY(height - height/10);
            this.amtIn++;
            this.ratio = this.amtIn/this.shots;
        })

        // ball/wall collision
        this.physics.add.collider(this.ball, this.walls);

        // ball/one-way collision
        this.physics.add.collider(this.ball, this.oneWay);
        
        let textConfig = {
            fontFamily: "Courier",
            fontSize: "18px",
            backgroundColor: "#68BAC9",
            color: "#034955",
            align: "right",
            padding: {
                top: 5,
                bottom: 5
            },
            fixedWidth: 0
        };

        this.stats = this.add.text(0, 0, `Shots: ${this.shots} | Score: ${this.amtIn} | Success Percentage: ${Math.round(this.ratio)}%`, textConfig);
    }

    update() {
        this.stats.text = `Shots: ${this.shots} | Score: ${this.amtIn} | Success Percentage: ${Math.round(this.ratio*1000)/1000}%`;
    }
}
/*
CODE CHALLENGE
Try to implement at least 3/4 of the following features during the remainder of class (hint: each takes roughly 15 or fewer lines of code to implement):
[X] Add ball reset logic on successful shot
[X] Improve shot logic by making pointer’s relative x-position shoot the ball in correct x-direction
[X] Make one obstacle move left/right and bounce against screen edges
[X] Create and display shot counter, score, and successful shot percentage
*/