package echoutil

import (
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/labstack/echo/v4"
	"github.com/stretchr/testify/assert"
)

type okRenderer struct{}

func (m *okRenderer) Render(w io.Writer) error {
	_, err := w.Write([]byte("render ok"))
	return err
}

type nokRenderer struct{}

func (m *nokRenderer) Render(w io.Writer) error {
	return errors.New("render nok")
}

type htmlRenderer struct{}

func (m *htmlRenderer) Render(w io.Writer) error {
	_, err := w.Write([]byte(`<html lang="en"><body></body></html>`))
	return err
}

func TestRenderNodx(t *testing.T) {
	// Setup renderer mocks
	okRendererIns := new(okRenderer)
	nokRendererIns := new(nokRenderer)

	t.Run("Successful Render", func(t *testing.T) {
		e := echo.New()
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		rec := httptest.NewRecorder()
		c := e.NewContext(req, rec)

		err := RenderNodx(c, http.StatusOK, okRendererIns)
		assert.NoError(t, err)
		assert.Equal(t, http.StatusOK, c.Response().Status)
		assert.Equal(t, "render ok", rec.Body.String())
	})

	t.Run("Unsuccessful Render", func(t *testing.T) {
		e := echo.New()
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		rec := httptest.NewRecorder()
		c := e.NewContext(req, rec)

		err := RenderNodx(c, http.StatusOK, nokRendererIns)
		assert.NoError(t, err)
		assert.Equal(t, http.StatusInternalServerError, rec.Code)
		assert.Equal(t, "render nok", rec.Body.String())
	})

	t.Run("Defaults HTML language to Chinese", func(t *testing.T) {
		e := echo.New()
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		rec := httptest.NewRecorder()
		c := e.NewContext(req, rec)

		err := RenderNodx(c, http.StatusOK, new(htmlRenderer))
		assert.NoError(t, err)
		assert.Equal(t, "zh-CN", rec.Header().Get("Content-Language"))
		assert.Contains(t, rec.Body.String(), `lang="zh-CN"`)
	})

	t.Run("Uses language cookie", func(t *testing.T) {
		e := echo.New()
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.AddCookie(&http.Cookie{Name: "pbw_language", Value: "en"})
		rec := httptest.NewRecorder()
		c := e.NewContext(req, rec)

		err := RenderNodx(c, http.StatusOK, new(htmlRenderer))
		assert.NoError(t, err)
		assert.Equal(t, "en", rec.Header().Get("Content-Language"))
		assert.Contains(t, rec.Body.String(), `lang="en"`)
	})
}

func TestRenderNilNodx(t *testing.T) {
	e := echo.New()
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	rec := httptest.NewRecorder()
	c := e.NewContext(req, rec)

	err := RenderNodx(c, http.StatusOK, nil)
	assert.NoError(t, err)
	assert.Equal(t, http.StatusOK, rec.Code)
	assert.Equal(t, "", rec.Body.String())
}
