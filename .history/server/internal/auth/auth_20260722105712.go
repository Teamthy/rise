package auth

import "fmt"

func RegisterUser(email string) string {
	return fmt.Sprintf("registered:%s", email)
}
