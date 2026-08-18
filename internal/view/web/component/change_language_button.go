package component

import (
	"github.com/eduardolat/pgbackweb/internal/util/pathutil"
	nodx "github.com/nodxdev/nodxgo"
	alpine "github.com/nodxdev/nodxgo-alpine"
	lucide "github.com/nodxdev/nodxgo-lucide"
)

type ChangeLanguageButtonParams struct {
	Position    dropdownPosition
	AlignsToEnd bool
	Size        size
}

func ChangeLanguageButton(params ChangeLanguageButtonParams) nodx.Node {
	return nodx.Div(
		alpine.XData("alpineChangeLanguageButton()"),
		alpine.XCloak(),
		nodx.Data("language-url", pathutil.BuildPath("/language")),

		nodx.ClassMap{
			"dropdown":        true,
			"dropdown-end":    params.AlignsToEnd,
			"dropdown-right":  params.Position == DropdownPositionRight,
			"dropdown-left":   params.Position == DropdownPositionLeft,
			"dropdown-top":    params.Position == DropdownPositionTop,
			"dropdown-bottom": params.Position == DropdownPositionBottom,
		},
		nodx.Div(
			nodx.Tabindex("0"),
			nodx.Role("button"),
			nodx.ClassMap{
				"btn btn-neutral": true,
				"btn-sm":          params.Size == SizeSm,
				"btn-lg":          params.Size == SizeLg,
			},
			lucide.Languages(),
			SpanText("Language"),
			lucide.ChevronDown(),
		),
		nodx.Ul(
			nodx.Tabindex("0"),
			nodx.ClassMap{
				"dropdown-content":                   true,
				"bg-base-100":                        true,
				"rounded-btn shadow-md":              true,
				"z-[1] w-[150px] p-2 space-y-2 my-2": true,
			},
			nodx.Li(languageOption("zh-CN", "中文", params.Size)),
			nodx.Li(languageOption("en", "English", params.Size)),
		),
	)
}

func languageOption(value, label string, size size) nodx.Node {
	return nodx.Button(
		alpine.XOn("click", "setLanguage('"+value+"')"),
		alpine.XBind("class", "language === '"+value+"' ? 'btn-active' : ''"),
		nodx.ClassMap{
			"btn btn-neutral btn-block": true,
			"btn-sm":                    size == SizeSm,
			"btn-lg":                    size == SizeLg,
		},
		nodx.Type("button"),
		SpanText(label),
	)
}
