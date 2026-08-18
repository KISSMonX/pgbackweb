package web

import (
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"

	"github.com/eduardolat/pgbackweb/internal/i18n"
	"github.com/labstack/echo/v4"
	"github.com/stretchr/testify/assert"
)

func TestSetLanguageHandler(t *testing.T) {
	t.Run("sets supported language", func(t *testing.T) {
		e := echo.New()
		form := url.Values{"language": {"en"}}
		req := httptest.NewRequest(http.MethodPost, "/language", strings.NewReader(form.Encode()))
		req.Header.Set(echo.HeaderContentType, echo.MIMEApplicationForm)
		rec := httptest.NewRecorder()
		c := e.NewContext(req, rec)

		err := setLanguageHandler(c)
		assert.NoError(t, err)
		assert.Equal(t, http.StatusOK, rec.Code)
		assert.Equal(t, "true", rec.Header().Get("HX-Refresh"))

		cookies := rec.Result().Cookies()
		if assert.Len(t, cookies, 1) {
			assert.Equal(t, i18n.CookieName, cookies[0].Name)
			assert.Equal(t, "en", cookies[0].Value)
			assert.Equal(t, "/", cookies[0].Path)
			assert.True(t, cookies[0].HttpOnly)
		}
	})

	t.Run("rejects unsupported language", func(t *testing.T) {
		e := echo.New()
		form := url.Values{"language": {"fr"}}
		req := httptest.NewRequest(http.MethodPost, "/language", strings.NewReader(form.Encode()))
		req.Header.Set(echo.HeaderContentType, echo.MIMEApplicationForm)
		rec := httptest.NewRecorder()
		c := e.NewContext(req, rec)

		err := setLanguageHandler(c)
		assert.NoError(t, err)
		assert.Equal(t, http.StatusBadRequest, rec.Code)
		assert.Empty(t, rec.Header().Values("Set-Cookie"))
	})
}
