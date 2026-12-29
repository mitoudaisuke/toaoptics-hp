const form = document.querySelector<HTMLFormElement>('#contact-form')!;
const submit = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
const success = form.querySelector<HTMLElement>('#form-success')!;
const error = form.querySelector<HTMLElement>('.form-error')!;
const label = submit.textContent;
const messages = form.dataset;

// 未設定ではJSが動くまで送信ボタンも無効にする。送信時に理由を表示する。
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  success.hidden = true;
  error.hidden = true;
  const endpoint = form.getAttribute('action');
  if (!endpoint) {
    error.textContent = messages.unavailable!;
    error.hidden = false;
    return;
  }

  submit.disabled = true;
  submit.textContent = messages.sending!;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      form.reset();
      success.hidden = false;
    } else {
      window.alert(messages.error);
    }
  } catch {
    window.alert(messages.networkError);
  } finally {
    submit.textContent = label;
    submit.disabled = false;
  }
});
submit.disabled = false;
export {};
