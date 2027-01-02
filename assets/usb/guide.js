'use strict'
;(() => {
  function showTarget() {
    const target = document.getElementById(location.hash.slice(1))
    if (target?.matches('details:not([open])')) {
      target.open = true
      target.scrollIntoView()
    }
  }
  showTarget()
  window.addEventListener('hashchange', showTarget)
  const bench = document.getElementById('bench')
  if (!bench) return
  const known = bench.querySelector('#known'), trial = bench.querySelector('#test')
  const result = bench.querySelector('output'), prompt = result.textContent
  const format = new Intl.NumberFormat('zh-Hant-HK',{maximumFractionDigits:3})
  function compare() {
    if (!known.validity.valid || !trial.validity.valid) {
      result.textContent = '請填入至少 0.01 秒的時間。'
      return
    }
    if (!known.value || !trial.value) {
      result.textContent = prompt
      return
    }
    const diff = trial.valueAsNumber - known.valueAsNumber
    const value = format.format(Math.abs(diff))
    result.textContent = !diff ? '這次兩條線用的時間相同。' : value === '0' ?
      '兩次相差不到 0.001 秒。' :
      '跟對照線相比，這次用要試的線' + (diff > 0 ? '多' : '少') + '等了 ' + value + ' 秒。'
  }
  bench.addEventListener('input',compare)
  bench.addEventListener('reset',() => {result.textContent = prompt})
  bench.addEventListener('submit',event => {event.preventDefault(); compare()})
})()

