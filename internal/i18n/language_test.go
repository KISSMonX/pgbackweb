package i18n

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestParse(t *testing.T) {
	tests := []struct {
		name     string
		value    string
		expected Language
		valid    bool
	}{
		{name: "Chinese", value: "zh-CN", expected: Chinese, valid: true},
		{name: "English", value: "en", expected: English, valid: true},
		{name: "Unsupported", value: "fr", expected: Chinese, valid: false},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			actual, valid := Parse(tt.value)
			assert.Equal(t, tt.expected, actual)
			assert.Equal(t, tt.valid, valid)
		})
	}
}

func TestFromRequest(t *testing.T) {
	t.Run("defaults to Chinese", func(t *testing.T) {
		r := httptest.NewRequest("GET", "/", nil)
		assert.Equal(t, Chinese, FromRequest(r))
	})

	t.Run("reads a supported cookie", func(t *testing.T) {
		r := httptest.NewRequest("GET", "/", nil)
		r.AddCookie(&http.Cookie{Name: CookieName, Value: "en"})
		assert.Equal(t, English, FromRequest(r))
	})
}
