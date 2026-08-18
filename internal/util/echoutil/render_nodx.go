package echoutil

import (
	"bytes"
	"io"
	"net/http"
	"strings"

	"github.com/eduardolat/pgbackweb/internal/i18n"
	"github.com/labstack/echo/v4"
)

type renderer interface {
	Render(w io.Writer) error
}

// RenderNodx renders a NodX component to the response of
// the echo context.
func RenderNodx(c echo.Context, code int, component renderer) error {
	if component == nil {
		return c.NoContent(code)
	}

	buf := bytes.Buffer{}
	err := component.Render(&buf)
	if err != nil {
		return c.String(http.StatusInternalServerError, err.Error())
	}

	language := i18n.FromRequest(c.Request())
	c.Response().Header().Set("Content-Language", string(language))
	html := strings.Replace(buf.String(), `lang="en"`, `lang="`+string(language)+`"`, 1)
	return c.HTML(code, html)
}
