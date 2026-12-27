# API
All controls use standard Custom Elements, use native semantic input/button elements inside their shadow roots, and expose a value property. Form-associated controls serialize their value through ElementInternals. Set soundEnabled=true only in response to an explicit user preference. Consult each file for the concrete value type.

- `recoil-feather-check`: boolean value; required, disabled.

- `recoil-orbit-radio`: value ember/tide/void.

- `recoil-ink-field`: string value; maxlength, disabled, required.

- `recoil-backdraft-tabs`: value sketch/ink/finish.
- `recoil-dust-progress`: value 0–100, visualPosition.
- `recoil-spark-rating`: value 0–5.

- `recoil-ribbon-toast`: message string, value boolean.
- `recoil-aura-tip`: message string, read-only open value.
- `recoil-crater-intake`: read-only array of selected file metadata.

- `recoil-command-cut`: string value, local command state.
- `recoil-signal-aura`: value ready/listening/thinking/working/asking/done/stuck.
- `recoil-fold-select`: value pencil/ink/color.

- `recoil-liquid-refresh`: value count, pull, busy, refreshHandler callback, refresh event.
- `recoil-wind-deck`: value index 0–3; title.
- `recoil-echo-stepper`: value integer 0–50.

- `recoil-flash-copy`: text string, read-only boolean value.
- `recoil-fan-accordion`: value timing/color/cleanup or null.
- `recoil-afterimage-segments`: value draft/normal/final.

- `recoil-comet-composer`: draft string, read-only value delivered message.
- `recoil-quad-practice`: value string 0–4 numeric digits, practice only.
- `recoil-review-stamp`: read-only boolean value of local approval.

- `recoil-charge-hold`: read-only boolean value, progress 0–1.
- `recoil-pulse-rating`: value 1–5.
- `recoil-notice-stack`: read-only array value, unread number.

- `recoil-curl-popover`: value ink/tone/paper.
- `recoil-rail-sort`: read-only array value.
- `recoil-overdrive-dial`: value 0–100.

- `recoil-calendar-leaf`: value ISO date, min and max ISO date.
- `recoil-pigment-mixer`: value hex, hsl array, contrast number.
- `recoil-chip-budget`: read-only allocation object, free count.

- `recoil-interval-timer`: duration seconds 1–120, read-only timer state object.
- `recoil-index-filter`: read-only selected ID value and filtered matches.
- `recoil-range-plumes`: value array lower and upper integers 0–100.

- `recoil-tag-fan`: read-only array value.
- `recoil-date-span`: value object from/to/days, settable from/to.
- `recoil-coin-total`: read-only cents/quantity/tax/total object.

- `recoil-check-sheets`: value array of selected sheet names.
- `recoil-conversion-swap`: read-only conversion object from/to/input/output.
- `recoil-page-slide`: value integer page, total integer 1–1000.

- `recoil-step-impact`: read-only object step/done/complete.
- `recoil-email-fold`: value string, valid boolean.
- `recoil-weekly-petals`: value ordered array Mon–Sun.

- `recoil-reading-brush`: read-only value object text/words/characters/seconds, text setter.
- `recoil-type-scale`: value integer px 12–32.
- `recoil-bookmark-pennants`: read-only array value.

- `recoil-cel-zoom`: value object zoom/x/y.
- `recoil-zone-orbits`: read-only utc/zone/local object.
- `recoil-palette-chips`: value selected/color/colors object.

- `recoil-task-board`: read-only array of task objects.
- `recoil-report-fan`: rows array, content text, value last downloaded filename.
- `recoil-parser-braces`: source string setter, read-only serialized value or null, valid boolean.

- `recoil-history-cels`: value committed text, index and frameCount.
- `recoil-query-ribbons`: read-only encoded local path and query.
- `recoil-practice-shield`: read-only sample character-rule count; no phrase submitted.

- `recoil-capacity-cels`: selected ordered array, capacity three.
- `recoil-share-seam`: share setter, value with a and b percentages.
- `recoil-graph-impacts`: array of four bounded integers, 0–100.

- `recoil-crop-cel`: value x,y,w,h percentages in bounded crop.
- `recoil-time-track`: value start/end/minutes/overnight or null.
- `recoil-csv-frames`: value parsed arrays or null; native validity.

- `recoil-contrast-split`: fg,bg,ratio,aa,aaa,large.
- `recoil-chord-cel`: captured key string or empty.
- `recoil-impact-point`: x,y integer positions from 0–100.

- `recoil-selection-cut`: current text value; selected range is native.
- `recoil-ink-compare`: reveal setter and numeric value 0–100.
- `recoil-deadline-drum`: reference,deadline,days or null.

- `recoil-type-alignment`: left,center,right,justify.
- `recoil-cel-transfer`: ordered active layer array.
- `recoil-lap-clock`: value elapsed ms,laps,running.

- `recoil-format-reel`: amount,locale,display,formatted or null.
- `recoil-mode-shutter`: rest,auto,active.
- `recoil-frame-validation`: confirmed name and frames or null.

- `recoil-panel-seam`: left region width 20–80.
- `recoil-ratio-gear`: a,b,gcd,first,second or null.
- `recoil-word-seeker`: content setter and query,count,index.

- `recoil-slug-press`: normalized local identifier.
- `recoil-month-wheel`: month,quarter,days.
- `recoil-column-fold`: ordered visible columns array.

- `recoil-aspect-lock`: width,height,locked.
- `recoil-byte-gauge`: bytes,points,units,valid.
- `recoil-preference-fold`: committed grid and guides flags.

- `recoil-caption-fold`: content setter and boolean expanded value.
- `recoil-score-balance`: a,b,weight,score.
- `recoil-sheet-pager`: page,size,rows.

- `recoil-mirror-cel`: rotation 0–270 and mirrored flag.
- `recoil-repeat-date`: reference,weekday,next,days or null.
- `recoil-alpha-ink`: base,ink,opacity,result.

- `recoil-frame-snap`: raw,step,snapped.
- `recoil-legend-ink`: visible ordered series,total.
- `recoil-delta-blade`: base,current,delta,percent or null.

- `recoil-anchor-grid`: anchor,x,y.
- `recoil-local-vault`: density,accent; optional storage-key attribute.
- `recoil-schema-check`: validated name,frames,reviewed or null.
- `recoil-format-proof`: format,text.
- `recoil-final-impact`: confirmed sequence,finish or null; stage.
