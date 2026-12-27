# API
All controls use standard Custom Elements, use native semantic input/button elements inside their shadow roots, and expose a value property. Form-associated controls serialize their value through ElementInternals. Set soundEnabled=true only in response to an explicit user preference. Consult each file for the concrete value type.

- `recoil-feather-check`: boolean value; required, disabled.

- `recoil-orbit-radio`: value ember/tide/void.

- `recoil-ink-field`: string value; maxlength, disabled, required.
