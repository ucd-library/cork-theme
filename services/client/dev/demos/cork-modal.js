import '@ucd-lib/cork-theme/elements/cork-modal';

// the title is in the heading slot, so the form can be labelled by it
export const hiddenKnobs = ['heading'];

// a category brand class on the modal colors its buttons
export const categoryBrandMenu = true;

// the modal starts closed, so a button above the demo opens it
export const actions = [
  { label: 'Open the modal', run: modal => modal.show() }
];

// Starting markup for the cork-modal demo: a form in the content, submitted by a button in the actions slot
export default `
<cork-modal>
  <h2 id="suggest-heading" class="h4">Suggest a book</h2>
  <form id="suggest-form" aria-labelledby="suggest-heading"
    onsubmit="event.preventDefault(); console.log('Suggested', Object.fromEntries(new FormData(this))); this.closest('cork-modal').close({ reason: 'submit' }); this.reset();">
    <p>We'll look into adding it to the collection.</p>
    <div class="field-container">
      <label for="suggest-title">Title</label>
      <input id="suggest-title" name="title" type="text" required autofocus>
    </div>
    <div class="field-container">
      <label for="suggest-author">Author</label>
      <input id="suggest-author" name="author" type="text">
    </div>
  </form>
  <button type="button" class="btn btn--invert" data-cork-modal-close>Cancel</button>
  <button type="submit" form="suggest-form" class="btn btn--primary">Suggest</button>
</cork-modal>
`;
