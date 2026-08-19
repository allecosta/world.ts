interface Rectangle {
    height: number,
    width: number
}

const rectangle: Rectangle = {
    height: 400,
    width: 100
}

console.log(rectangle);

interface ColorRectangle extends Rectangle {
    color: string
}

const newRectangle: ColorRectangle = {
    color: "red",
    height: 400,
    width: 100
}

console.log(newRectangle);