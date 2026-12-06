# WebdriverIO + Cucumber (BDD) Practice Project

A small UI test automation project for learning **BDD testing** with
[WebdriverIO](https://webdriver.io/) and [Cucumber](https://cucumber.io/).

All tests run against the free practice site
[the-internet.herokuapp.com](https://the-internet.herokuapp.com), so there is
nothing to set up on your machine other than Node.js and Chrome.

---

## What "BDD" means here

Instead of writing tests directly in JavaScript, you write them in plain English
first:

```gherkin
Scenario: Login with valid credentials
  Given the user is on the login page
  When the user logs in with username "tomsmith" and password "SuperSecretPassword!"
  Then the secure area should be displayed
```

Each of those English lines is called a **step**, and every step is connected to
a small piece of JavaScript that actually drives the browser. That connection is
the whole idea behind BDD: anyone can read the test, and the code lives
somewhere else.

---

## Project layout

```
features/            <- the tests, written in plain English (Gherkin)
step-definitions/    <- the JavaScript behind each English step
pageobjects/         <- selectors and actions for each web page
wdio.conf.js         <- WebdriverIO settings (browser, URL, reporters)
package.json         <- dependencies and npm scripts
```

Three folders, three jobs:

| Folder | Holds | Example |
|---|---|---|
| `features/` | *What* we are testing | `Then the secure area should be displayed` |
| `step-definitions/` | *How* each step runs | `await expect(LoginPage.pageHeading).toHaveText('Secure Area')` |
| `pageobjects/` | *Where* things are on the page | `get usernameInput() { return $('#username'); }` |

Keeping selectors in `pageobjects/` is the **Page Object Model**. If a button's
ID ever changes, you fix it in one file instead of hunting through every test.

---

## Getting started

You need **Node.js 18 or newer** and **Google Chrome** installed. WebdriverIO
downloads the matching ChromeDriver by itself, so you don't have to.

```bash
npm install
```

---

## Running the tests

Run everything:

```bash
npm run wdio
```

Run a single feature file:

```bash
npx wdio run ./wdio.conf.js --spec features/login.feature
```

A Chrome window opens, the tests click through the site, and you get a summary
in the terminal like this:

```
[chrome] Login Functionality
[chrome]    ✓ Given the user is on the login page
[chrome]    ✓ When the user logs in with username "tomsmith" and password "SuperSecretPassword!"
[chrome]    ✓ Then the secure area should be displayed
```

The feature files run **one at a time**, not in parallel (`maxInstances: 1` in
`wdio.conf.js`). It's slower, but much easier to follow while you're learning.

---

## Allure report

The terminal output disappears as soon as you close it. Allure turns the same
run into a browsable HTML report with timings, steps and screenshots of
failures.

```bash
npm run wdio       # 1. run the tests (writes raw data to allure-results/)
npm run report     # 2. build the HTML report and open it in your browser
```

Or do both in one go:

```bash
npm test           # runs the tests, then builds the report
npm run report:open
```

The available scripts:

| Script | What it does |
|---|---|
| `npm run wdio` | Runs the tests |
| `npm run report:generate` | Builds `allure-report/` from `allure-results/` |
| `npm run report:open` | Opens the report in your browser |
| `npm run report` | Generate + open |
| `npm test` | Run the tests, then generate the report |

> **Note:** Allure's report generator runs on Java, so you need a JDK installed
> if `npm run report:generate` complains about `java`. The tests themselves
> don't need Java at all.

`allure-results/` is wiped at the start of every run, so the report always shows
the latest run only.

---

## What's covered

| Feature file | Page under test | What you'll learn from it |
|---|---|---|
| `login.feature` | `/login` | Typing into fields, clicking, reading error messages, `Scenario Outline` for data-driven tests |
| `checkboxes.feature` | `/checkboxes` | Checking the state of elements, not just their text |
| `javascript_alerts.feature` | `/javascript_alerts` | Handling browser popups (alert, confirm, prompt) |
| `dynamic_loading.feature` | `/dynamic_loading` | Waiting properly for slow elements instead of using `sleep` |

---

## Writing your first test

1. **Add the scenario** in a `.feature` file, in plain English:

   ```gherkin
   Scenario: The page has a heading
     Given the user is on the login page
     Then the heading should say "Login Page"
   ```

2. **Run it.** Cucumber will tell you the new step isn't defined yet and print a
   code snippet for it. That's normal and expected.

3. **Add the step definition** in the matching `*.steps.js` file:

   ```js
   Then('the heading should say {string}', async (text) => {
       await expect(LoginPage.pageHeading).toHaveText(text);
   });
   ```

4. **Put the selector in the page object**, never in the step:

   ```js
   get pageHeading() { return $('h2'); }
   ```

5. Run it again. Green.

`{string}` and `{int}` in a step are placeholders — whatever the feature file
puts in quotes gets passed into your function as an argument, which is how one
step definition can serve many scenarios.

---

## Two gotchas worth knowing

These both cost real debugging time in this project, so they're written down
here instead of being rediscovered:

- **Don't put `/` in a step name.** Cucumber reads `add/remove` as "either *add*
  or *remove*", so the step silently never matches. Write "add and remove"
  instead.
- **Browser popups need `unhandledPromptBehavior: 'ignore'`** in the
  capabilities (see `wdio.conf.js`). Without it Chrome closes the popup by
  itself before your test can read it, and a prompt comes back as `null`. Also
  avoid `browser.isAlertOpen()` — calling it closes the dialog you were about to
  handle.

---

## Useful links

- [WebdriverIO docs](https://webdriver.io/docs/gettingstarted)
- [Cucumber expressions](https://github.com/cucumber/cucumber-expressions#readme) (the `{string}` / `{int}` placeholders)
- [WebdriverIO matchers](https://webdriver.io/docs/api/expect-webdriverio) (`toHaveText`, `toBeSelected`, …)
- [The practice site](https://the-internet.herokuapp.com)
