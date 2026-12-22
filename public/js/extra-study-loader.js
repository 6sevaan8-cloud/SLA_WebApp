// Lazy loader & cache for Extra Study (English for Different Purposes) modules.
const CACHE_VER = '27';

let _stepMod = null;
let _logiMod = null;
let _ieltsMod = null;
let _loadPromise = null;

export function isExtraStudyLoaded() {
  return !!(_stepMod && _logiMod && _ieltsMod);
}

export function getStepData() {
  return _stepMod;
}

export function getLogiData() {
  return _logiMod;
}

export function getIeltsData() {
  return _ieltsMod;
}

export async function loadAllExtraStudyData() {
  if (isExtraStudyLoaded()) return { step: _stepMod, logi: _logiMod, ielts: _ieltsMod };
  if (_loadPromise) return _loadPromise;
  _loadPromise = Promise.all([
    import(`/data/extra_study/step_grammar.js?v=${CACHE_VER}`),
    import(`/data/extra_study/logibridge.js?v=${CACHE_VER}`),
    import(`/data/extra_study/ielts_lab.js?v=${CACHE_VER}`)
  ])
    .then(([step, logi, ielts]) => {
      _stepMod = step;
      _logiMod = logi;
      _ieltsMod = ielts;
      return { step, logi, ielts };
    })
    .finally(() => {
      _loadPromise = null;
    });
  return _loadPromise;
}
