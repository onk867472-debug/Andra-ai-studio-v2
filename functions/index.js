const {onCall, HttpsError} = require('firebase-functions/v2/https');
const {defineSecret} = require('firebase-functions/params');
const {initializeApp} = require('firebase-admin/app');
const {getAuth} = require('firebase-admin/auth');
initializeApp();
// Add provider secrets with: firebase functions:secrets:set AI_IMAGE_API_KEY
const imageKey = defineSecret('AI_IMAGE_API_KEY');
exports.generateCreative = onCall({secrets:[imageKey], maxInstances:5}, async (request) => {
  if (!request.auth) throw new HttpsError('unauthenticated','Silakan masuk terlebih dahulu.');
  const {module, prompt} = request.data || {};
  const allowed = ['image','video','motion','product','voice'];
  if (!allowed.includes(module) || typeof prompt !== 'string' || prompt.trim().length < 3) {
    throw new HttpsError('invalid-argument','Modul atau prompt tidak valid.');
  }
  // Provider-specific implementation goes here. Never return a fake generation result.
  throw new HttpsError('failed-precondition',
    'Provider AI belum dikonfigurasi. Hubungkan API provider yang sesuai pada Firebase Functions.');
});
exports.setAdminClaim = onCall(async (request) => {
  if (!request.auth || request.auth.token.admin !== true) throw new HttpsError('permission-denied','Admin saja.');
  const {uid, enabled} = request.data || {};
  if (!uid || typeof enabled !== 'boolean') throw new HttpsError('invalid-argument','Data tidak valid.');
  await getAuth().setCustomUserClaims(uid,{admin:enabled});
  return {success:true};
});