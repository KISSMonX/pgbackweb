package web

import (
	"net/http"
	"time"

	"github.com/eduardolat/pgbackweb/internal/i18n"
	"github.com/eduardolat/pgbackweb/internal/util/pathutil"
	"github.com/eduardolat/pgbackweb/internal/view/web/respondhtmx"
	"github.com/labstack/echo/v4"
)

func setLanguageHandler(c echo.Context) error {
	language, ok := i18n.Parse(c.FormValue("language"))
	if !ok {
		return c.String(http.StatusBadRequest, "unsupported language")
	}

	c.SetCookie(&http.Cookie{
		Name:     i18n.CookieName,
		Value:    string(language),
		Path:     pathutil.BuildPath("/"),
		MaxAge:   int((365 * 24 * time.Hour).Seconds()),
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
	})

	return respondhtmx.Refresh(c)
}
