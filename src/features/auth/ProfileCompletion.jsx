import { User, Warning } from '@phosphor-icons/react';
import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { TAKEN_USERNAMES } from '../../state/data.js';
import { AuthLayout, TextField } from './AuthLayout.jsx';
import CropPhotoModal from './CropPhotoModal.jsx';

const MAX_BYTES = 5 * 1024 * 1024;
const cleanUsername = (v) => v.toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 30);

// 3f — Profile Completion (Creator)
export default function ProfileCompletion() {
  const nav = useNavigate();
  const { state, update } = useApp();
  const fileRef = useRef(null);
  const [first, setFirst] = useState(state.user.firstName);
  const [last, setLast] = useState(state.user.lastName);
  const [username, setUsername] = useState(state.user.username);
  const [photo, setPhoto] = useState(state.user.photo);
  const [photoError, setPhotoError] = useState('');
  const [taken, setTaken] = useState(false);
  const [crop, setCrop] = useState(null); // { src } | { failed: true }

  if (!state.pending.email && !state.pending.phone && !state.user.email) return <Navigate to="/signin" replace />;

  const filled = first.trim() && last.trim() && username.length >= 3;

  const pick = () => fileRef.current?.click();
  const onFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!/^image\/(png|jpe?g)$/.test(f.type)) { setPhotoError('Please use a PNG or JPG image.'); return; }
    if (f.size > MAX_BYTES) { setPhotoError('This file is too large. Please use a PNG or JPG under 5MB.'); return; }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => setCrop({ src: reader.result });
    reader.onerror = () => setCrop({ failed: true });
    reader.readAsDataURL(f);
  };

  const suggestions = () => {
    const base = cleanUsername(first || username) || 'creator';
    const l = cleanUsername(last);
    return [l ? `${base}.${l}` : `${base}.creates`, l ? `${base}_${l[0]}` : `${base}_1`, `its${base}`];
  };

  const submit = (e) => {
    e.preventDefault();
    if (!filled) return;
    if (TAKEN_USERNAMES.includes(username)) { setTaken(true); return; }
    if (!photo) { setPhotoError('A profile photo is required'); return; }
    update((s) => ({
      signedIn: true,
      user: { ...s.user, firstName: first.trim(), lastName: last.trim(), username, photo },
    }));
    nav('/onboarding/website');
  };

  const btnClass = !filled ? '' : photo ? 'violet' : photoError ? 'muted' : '';

  return (
    <AuthLayout>
      <form className="p-card" onSubmit={submit} noValidate>
        <h1 className="p-title">Complete your profile</h1>
        <p className="p-sub">This is how fans will see you.</p>

        <div className="avatar-wrap">
          <button type="button" className={`avatar-up ${photoError ? 'error' : ''}`} onClick={pick} aria-label={photo ? 'Replace photo' : 'Upload photo'}>
            <span className="disc">{photo ? <img src={photo} alt="" /> : <User size={45} weight="bold" />}</span>
            {!photo && <span className="plus" aria-hidden="true">+</span>}
          </button>
          {photo && <button type="button" className="replace" onClick={pick}>Replace Photo</button>}
          <input ref={fileRef} type="file" accept="image/png,image/jpeg" hidden onChange={onFile} />
        </div>
        {photoError && (
          <p className="p-upload-err" role="alert"><Warning size={16} color="var(--icon-error)" /> {photoError}</p>
        )}

        <div className="p-row">
          <div className="p-field">
            <label htmlFor="fn">First Name</label>
            <TextField id="fn" placeholder="First name" autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} />
          </div>
          <div className="p-field">
            <label htmlFor="ln">Last Name</label>
            <TextField id="ln" placeholder="Last name" autoComplete="family-name" value={last} onChange={(e) => setLast(e.target.value)} />
          </div>
        </div>

        <div className="p-field stretch">
          <label htmlFor="un">Username</label>
          <TextField id="un" placeholder="Choose a username" autoComplete="username" value={username} error={taken}
            onChange={(e) => { setUsername(cleanUsername(e.target.value)); setTaken(false); }} />
          {taken && (
            <>
              <p className="a-error" role="alert"><Warning size={14} color="var(--icon-primary)" /> This username is already taken.</p>
              <div className="p-suggest">
                <span>Try:</span>
                {suggestions().map((s) => (
                  <button type="button" key={s} onClick={() => { setUsername(s); setTaken(false); }}>{s}</button>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="p-url">creators.app/{username || 'username'}</p>

        <button type="submit" className={`a-btn ${btnClass}`} disabled={!filled}>Continue</button>
      </form>

      {crop && (
        <CropPhotoModal
          src={crop.src}
          failed={crop.failed}
          onCancel={() => setCrop(null)}
          onRetry={() => { setCrop(null); pick(); }}
          onFail={() => setCrop({ failed: true })}
          onSave={(dataUrl) => { setPhoto(dataUrl); setPhotoError(''); setCrop(null); }}
        />
      )}
    </AuthLayout>
  );
}
