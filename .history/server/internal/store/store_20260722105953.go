package store

import (
	"sync"
	"time"

	"rise/server/internal/models"
)

type Store struct {
	mu     sync.RWMutex
	Habits []models.Habit
	Goals  []models.Goal
	Users  []models.User
}

func NewStore() *Store {
	return &Store{}
}

func (s *Store) AddHabit(h models.Habit) models.Habit {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Habits = append(s.Habits, h)
	return h
}

func (s *Store) ListHabits() []models.Habit {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]models.Habit, len(s.Habits))
	copy(out, s.Habits)
	return out
}

func (s *Store) AddGoal(g models.Goal) models.Goal {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Goals = append(s.Goals, g)
	return g
}

func (s *Store) ListGoals() []models.Goal {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]models.Goal, len(s.Goals))
	copy(out, s.Goals)
	return out
}

func (s *Store) AddUser(u models.User) models.User {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Users = append(s.Users, u)
	return u
}

func NewHabit(name, frequency string) models.Habit {
	return models.Habit{ID: "habit-" + time.Now().Format("150405"), Name: name, Frequency: frequency, Streak: 1, CreatedAt: time.Now().Format(time.RFC3339)}
}

func NewGoal(title, targetDate string) models.Goal {
	return models.Goal{ID: "goal-" + time.Now().Format("150405"), Title: title, TargetDate: targetDate, Progress: 0, CreatedAt: time.Now().Format(time.RFC3339)}
}

func NewUser(name, email string) models.User {
	return models.User{ID: "user-" + time.Now().Format("150405"), Name: name, Email: email, CreatedAt: time.Now().Format(time.RFC3339)}
}
