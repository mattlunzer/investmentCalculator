# Investment calculator

A responsive, accessible static calculator. No dependencies, backend, analytics,
external fonts, or API keys. Contract details stay in the browser.

## Use

Open `index.html` in a modern browser. Enter a total contract value (TCV) in USD
from $0 to $1 trillion, with up to two decimal places, and select a 1-5 year term.
Results update immediately; the Calculate button also supports form submission.
Invalid inputs clear the results and show an error.

| Result | Formula |
| --- | --- |
| Annual contract value (ACV) | TCV / Term |
| RR | ACV * 0.25 |
| Investment (Inv) | ACV * 0.20 |

Calculations use unrounded ACV; only displayed results are rounded to cents.
For example, $100,000 over 5 years gives ACV $20,000, RR $5,000, and Inv $4,000.
These are simple annual allocations, not compounded investment returns.

## GitHub Pages deployment

The included `.github/workflows/pages.yml` publishes the three site files only.
In this public repository's **Settings > Pages**, set **Source** to
**GitHub Actions**. Push to `main` or run **Deploy static site to Pages** from
the Actions tab. GitHub Pages for a public repository requires no paid hosting.

Site address after a successful deployment:
<https://mattlunzer.github.io/investmentCalculator/>

To configure with an authorized GitHub CLI account:

```powershell
gh api --method POST repos/mattlunzer/investmentCalculator/pages -f build_type=workflow
```

If Pages already exists, use `--method PUT` instead. Check the Actions run for
deployment status. Subsequent pushes to `main` deploy automatically.

## Manual checks

- $100,000 / 5 years: ACV $20,000.00; RR $5,000.00; Inv $4,000.00.
- $100,000 / 3 years: ACV $33,333.33; RR $8,333.33; Inv $6,666.67.
- $0 produces three $0.00 results; all five terms are available.
- Empty, negative, over-limit, or fractional-cent input shows an error and clears results.
- Check keyboard navigation, the Calculate button, and a narrow mobile viewport.
