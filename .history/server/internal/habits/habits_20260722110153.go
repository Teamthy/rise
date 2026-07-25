package habits

type Habit struct {
	ID     string
	Name   string
	Streak int
}

func NewHabit(name string) Habit {
	return Habit{ID: "habit-1", Name: name, Streak: 1}
}
