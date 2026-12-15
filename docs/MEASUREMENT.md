# Measurement conventions and worked examples

These inputs are fictional. The browser calculates from supplied numbers and cannot know how an instrument was zeroed, whether the drawing matches a manufactured part, or how much uncertainty the reading contains.

## Choose the precision before interpreting the number

Millimeter dimensions in the fixed-precision instruments are entered as plain decimal text. Integer metrics in the API generally use thousandths of a millimeter; `24050` represents `24.050 mm`. Do not round an already normalized decision again using numbers from the drawing. Reject an invalid draft before reading a result, rather than treating missing values as zero. Commas delimit a list, so do not enter `24,05` intending one decimal value.

| Input or scenario | Result | Why |
| --- | --- | --- |
| Nominal 24.000, actual 24.050, tolerance 0.050 mm | Within | Inclusive upper bound |
| Nominal 24.000, actual 23.949, tolerance 0.050 mm | Outside | 0.001 mm beyond the lower bound |
| 1 mm to inches | 5/127 in; 0.0394 in displayed | Exact ratio with rounded presentation |
| Readings 24.021, 24.017, 24.023, 24.016 mm | 0.007 mm span; 24.01925 mm mean | Division retains fractional thousandths |
| Nominal 20, 10, 6; minus 0.10, 0.05, 0.02; plus 0.20, 0.05, 0.04 mm | 35.830–36.290 mm | Distinct sums for each side |
| Shim target 0.400 mm; stock 0.350, 0.450 mm | 0.350 mm | Equal-error tie favors undershoot |
| Bore 8.025 mm; pins 7.900, 8.000, 8.025, 8.030 mm | 8.025 mm, nominal clearance 0 | Equality is allowed by the arithmetic |
| Reading 24.006 mm, zero −0.008 mm | 24.014 mm | Subtract the signed zero error |

Pattern Spacing with length 96 mm, left 8 mm, right 12 mm, and four centers uses endpoints 8 mm and 84 mm and three intervals. A nonintegral interval does not move the final prescribed endpoint. Coincident endpoint offsets are invalid.

## Preserve the boundary between review and record

The comparator does not write its public `value` until clamp. The conversion updates on valid edits. The register models entry actions, has one level of undo, and is reset by reload. The seven extended instruments recompute a draft but record only on explicit activation. Their snapshot getters are for host applications; read the [API](API.md) before wiring persistence.

## What these instruments do not establish

A numeric clearance is no proof of physical fit, acceptable uncertainty, gauge calibration, statistical capability, or compliance with a drawing. Repeatability summarizes the supplied observations; Stack Limits sums a worst-case range without estimating probability. For real inspection criteria, use the applicable controlled procedure and approved equipment. See [limitations](../DISCLAIMER.md).
