# Technical proof | List of strings

This is my solution for the front-end technical proof. It is a list of strings where the user can add new items, select them, delete them and undo the changes.

I have done it twice, in Vanilla JS and in React. Both versions have the same design and the same behaviour.

## Technologies Used

- `vanilla/`: HTML, CSS and JavaScript in ES modules, without dependencies and without build
- `react/`: React 19 with TypeScript and Vite
- Vitest and Testing Library for the tests of the React version
- Prettier for the format of both versions

## Setup Instructions

### Vanilla

1. Start a static server on the `vanilla` folder by running `npx serve vanilla` in the project folder
2. Navigate to the address it prints in your web browser to view the app

The app itself has nothing to install or to build, and any other static server works too (for example `python3 -m http.server --directory vanilla`). It doesn't open with a double click on `index.html`, decision 2 explains why.

### React

You need Node 22.12 or newer.

1. Go to the React folder with `cd react`
2. Install the dependencies by running `pnpm install` (`npm install` works too)
3. Start the app by running `pnpm dev`
4. Navigate to http://localhost:5173 in your web browser to view the app

The tests run with `pnpm test` and the production build with `pnpm build`.

## Usage

- The ADD button opens a dialog to write the text of the new item. An empty text, or a text with only spaces, can't be added because the button of the dialog stays disabled
- Click on an item to select it and click again to unselect it. You can select several items at the same time
- The DELETE button deletes all the selected items. A double click on an item deletes only that item
- The undo button goes back one change each time, so you can undo all the adds and deletes and not only the last one
- With the keyboard: Tab moves between the items, Enter or Space selects an item, Delete or Backspace deletes the selected ones and Escape closes the dialog

## Project structure

```
vanilla/
  index.html
  styles.css
  js/
    main.js             creates the store and connects it with the views
    reducer.js          the state of the list and the rules to change it
    store.js            keeps the state and tells when it changes
    itemList.js         the list: draws the items and listens to clicks and keys
    listActions.js      the Undo, Delete and Add buttons
    addItemDialog.js    the dialog to write a new item

react/src/
  main.tsx
  App.tsx               connects the hook with the components
  App.test.tsx          tests that use the whole app like a user would
  hooks/
    useList.ts          the state of the list and the functions that change it
  reducer/              the same reducer, with its types and its tests
  components/
    Layout.tsx          the card with the title and the text
    ItemList.tsx        the list: draws the items and listens to clicks and keys
    ListActions.tsx     the Undo, Delete and Add buttons
    AddItemDialog.tsx   the dialog to write a new item
    UndoIcon.tsx
  styles/
    index.css           a copy of vanilla/styles.css
  test/
    setup.ts            loads the matchers of Testing Library for the tests
```

## Decisions

These are the decisions that I think are worth explaining, with what I left aside and what each one costs.

### 1. The same four pieces in both versions

Both versions are organised in the same way:

- A reducer with all the rules of the list: add, select, delete and undo. It is a plain function that doesn't know the DOM or React
- Something that keeps the state: a small store in vanilla (`store.js`) and the `useList` hook in React
- The views, that only receive the data to draw and the functions to call. They don't know the store or the action types
- One file that connects everything: `main.js` in vanilla and `App.tsx` in React

I did it like this to have the rules in one place that can be tested without a browser, and so the two versions can be read side by side. In vanilla the short way was to keep the state in the DOM itself, with a class on the selected `<li>`, but then the undo has to read the HTML and build it again.

The cost is that there are more files than a list of strings needs. Also the reducer is written twice, in JavaScript and in TypeScript, because I wanted each folder to work on its own.

### 2. Vanilla: ES modules, without a bundler

The JavaScript is split in ES modules, one file for each responsibility. Nothing is global: each file exports its part and `main.js` imports them. The other ways were a single file loaded with a normal `<script>`, which opens with a double click but has everything mixed, or several normal scripts that share global variables, where the order of the `<script>` tags matters.

The cost is that browsers don't load modules from a `file://` address, so this version needs a local server. If `index.html` is opened directly, the page says it instead of showing a list that does nothing. I didn't add a bundler: for six small files it only adds a build step to a version that doesn't have one.

### 3. React: `App` only connects, and there is no Context

`App` connects the pieces and keeps whether the dialog is open, nothing more. The state of the list is in the `useList` hook, the card with the title is in `Layout` and the buttons are in `ListActions`. The data goes down as props and the changes go up with callbacks. `Layout` gets its content as `children`, so `App` gives the props directly to each component and nothing has to pass through a component that doesn't use it.

I didn't use a Context or a state library. There is only one screen, and with a Context it would be less clear where each component gets its data from. With a second screen that needed the list I would move `useList` to a provider.

The functions of `useList` are not wrapped in `useCallback`. No component is memoized and no effect depends on them, so it would add code without changing any render.

### 4. Undo keeps the previous lists

The brief asks to undo at least the last change, and I made it undo all of them one by one. Before every add and every delete the reducer saves the current `items` array in `history`, and undo puts back the last one.

The other way was to save each action and apply its opposite, for example adding the deleted items again in their positions. It uses less memory, but every new action needs its own opposite. Keeping the lists, a new action only has to save `items` before changing it. It is cheap because the arrays are never mutated: saving a list is saving a reference to the old array, and the items inside are shared.

The cost is that `history` grows with every change and has no limit. Two more things I decided here: selecting an item is not a change to undo, and an id is never used twice because `nextId` doesn't go back with the undo.

### 5. The native `<dialog>`

The window to add an item is a `<dialog>` opened with `showModal()`. The browser gives the backdrop, keeps the focus inside, closes it with Escape and returns the focus to the ADD button. The other way was a `<div>` with my own code for all of that, which is more code and easier to get wrong.

It has two costs. Closing it with a click outside is not included, so I close it on a `mousedown` on the backdrop. I use `mousedown` because with `click`, selecting the text of the input and releasing the mouse outside closes the dialog. And jsdom doesn't implement `showModal()`, so the React tests run on happy-dom.

### 6. Click and double click on the same item

A click selects an item and a double click deletes it. A double click is also two clicks, so the item is selected and unselected before it is deleted. The other way was to wait some milliseconds after each click to see if another one comes, and that makes every selection slower. I preferred that the item answers at once.

This has a consequence in the vanilla version. If the list is drawn again after the first click, the second click lands on a new node and the browser doesn't fire `dblclick`. So the list is only rebuilt when `items` is a different array, and selecting only changes the `aria-selected` of the nodes that are already there.

### 7. Two levels of tests

The reducer has its own tests, because all the rules are there and they run without rendering anything. `App.test.tsx` tests the whole app like a user would: it clicks, types and uses the keyboard, and it finds the elements by their role and their text, not by their classes.

I didn't write tests for each component alone, because they would repeat what the tests of the app already check. The cost is that when one of those fails it doesn't say which component is the wrong one. What I get is that the tests don't depend on how the code is organised. They only use what is on the screen, so the state and the components can be moved without touching the tests.

## Other notes about the code

- The id of a new item comes from `nextId` and not from the length of the list, because after deleting an item the length would repeat an id
- The CSS is the same in both versions, `react/src/styles/index.css` is a copy of `vanilla/styles.css`. The sizes, colours and font come from the XD design. The design only has the desktop size, so on small screens the card and the buttons get smaller
- The text written by the user is never inserted as HTML: the vanilla version uses `textContent` and React escapes it

## Known limitations

- The arrow keys don't move between the items. Each item is reached with Tab, and that is not the complete keyboard behaviour of a listbox
- The vanilla version has no tests. Its reducer is the same as the React one, which is tested, but the copy and the code that touches the DOM are not
- The list is not saved. Every reload starts again with the four items of the design
