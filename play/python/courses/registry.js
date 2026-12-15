/* Реестр модулей. Чтобы добавить тему: создайте courses/<id>.js (по образцу loops.js)
   и допишите <id> в COURSE_FILES. Порядок = порядок карточек на странице курса. */
window.COURSES = [];
window.COURSE = null;
window.COURSE_FILES = ["basics", "conditions", "loops", "random_lists", "game"];
/* Для переключателя модулей в тренажёре (держите в одном порядке с COURSE_FILES) */
window.COURSE_INDEX = [
  {id:"basics", title:"Основы Python", icon:"🌱"},
  {id:"conditions", title:"Условия и отступы", icon:"🔀"},
  {id:"loops", title:"Циклы", icon:"🔁"},
  {id:"random_lists", title:"random и списки", icon:"🎲"},
  {id:"game", title:"Своя игра", icon:"🎮"}
];
function registerCourse(c){ window.COURSES.push(c); window.COURSE = c; }
