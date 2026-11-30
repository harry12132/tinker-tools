# Tinker design system

Tinker is a utility product. The interface exists to get users from question to answer with as little friction as possible.

Visual direction: dark, precise, compact, text-led. Surfaces and hairline borders establish structure. Accent colour is reserved for meaningful action or result emphasis. No decorative gradients, glow effects, fake dashboards, excessive pills, or oversized marketing sections.

Tokens: canvas #08090A; surface #0F1011; elevated #151617; border #232529; subtle border #1B1D20; primary text #F2F3F3; secondary #A4A7AA; quiet #6F7378; accent #E4F222.

Geometry: 4px controls, 6px tool containers, 8px larger surfaces, 4px spacing base, 44px minimum control height.

Typography: body 15px/1.5; tool title 28–38px; labels 13px; supporting text 13px; micro 11px.

Factory constraint: future generated tools consume approved components and tokens rather than inventing page-level visual styles. Tool implementations supply behavior/content; the runtime supplies the visual system.