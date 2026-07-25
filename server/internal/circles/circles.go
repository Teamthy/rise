package circles

type Circle struct {
	ID   string
	Name string
}

func NewCircle(name string) Circle {
	return Circle{ID: "circle-1", Name: name}
}
