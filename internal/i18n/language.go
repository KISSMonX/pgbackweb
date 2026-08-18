package i18n

import "net/http"

type Language string

const (
	CookieName      = "pbw_language"
	Chinese         = Language("zh-CN")
	English         = Language("en")
	DefaultLanguage = Chinese
)

func Parse(value string) (Language, bool) {
	switch Language(value) {
	case Chinese:
		return Chinese, true
	case English:
		return English, true
	default:
		return DefaultLanguage, false
	}
}

func FromRequest(r *http.Request) Language {
	cookie, err := r.Cookie(CookieName)
	if err != nil {
		return DefaultLanguage
	}

	language, ok := Parse(cookie.Value)
	if !ok {
		return DefaultLanguage
	}
	return language
}
