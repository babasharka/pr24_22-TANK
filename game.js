
let ctx = document.getElementById('gameCanvas').getContext('2d');
let x = 0; // начальная позиция x
let y = 0; // начальная позиция y
let speed = 3; // скорость движения
let size = 20; // размер квадрата
let direction = 'right'; // начальное направление движения
function draw() {
    ctx.clearRect(0, 0, 500, 500); // очистка канваса
    ctx.fillStyle = 'purple'; // задаем цвет фиолетового
    ctx.fillRect(x, y, size, size); // рисуем квадрат
    if (direction === 'right') {
        x += speed;
        if (x + size > 500) {
            x = 500 - size;
            direction = 'down';
        }
    } else if (direction === 'down') {
        y += speed;
        if (y + size > 500) {
            y = 500 - size;
            direction = 'left';
        }
    } else if (direction === 'left') {
        x -= speed;
        if (x < 0) {
            x = 0;
            direction = 'up';
        }
    } else if (direction === 'up') {
        y -= speed;
        if (y < 0) {
            y = 0;
            direction = 'right';
        }
    }

    requestAnimationFrame(draw);
}
draw(); // начальный вызов функции