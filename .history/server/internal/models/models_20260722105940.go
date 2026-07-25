package models

type Habit struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	Frequency  string `json:"frequency"`
	Streak     int    `json:"streak"`
	CreatedAt  string `json:"createdAt"`
}

type Goal struct {
	ID         string `json:"id"`
	Title      string `json:"title"`
	TargetDate string `json:"targetDate"`
	Progress   int    `json:"progress"`
	CreatedAt  string `json:"createdAt"`
}

type User struct {
	ID        string `json:"id"`
	Email     string `json:"email"`
	Name      string `json:"name"`
	CreatedAt string `json:"createdAt"`
}
