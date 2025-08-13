console.log("JavaScript-filen är laddad");

document.addEventListener("DOMContentLoaded", function () {
  const courses = [
    { title: "Systemutveckling", time: "2 år", points: "400 YH-poäng" },
    { title: ".NET-utvecklare", time: "2 år", points: "300 YH-poäng" },
    { title: "AI developer", time: "2 år", points: "300 YH-poäng" },
    { title: "DevOps Engineer", time: "2 år", points: "300 YH-poäng" },
    { title: "Frontendutvecklare", time: "2 år", points: "300 YH-poäng" },
    { title: "Backendutvecklare", time: "2 år", points: "300 YH-poäng" },
    { title: "Artificiell Intelligens", time: "2 år", points: "300 YH-poäng" },
    { title: "Data engineer", time: "2 år", points: "300 YH-poäng" },
    { title: "Javautvecklare", time: "2 år", points: "300 YH-poäng" },
  ];

  const coursesContainer = document.querySelector('.courses-container');

  if (coursesContainer) {
    courses.forEach(course => {
      const box = document.createElement('div');
      box.className = 'course-box';

      const title = document.createElement('h3');
      title.className = 'course-title';
      title.textContent = course.title;

      const time = document.createElement('p');
      time.className = 'course-info';
      time.textContent = `Längd: ${course.time}`;

      const points = document.createElement('p');
      points.className = 'course-info';
      points.textContent = `Poäng: ${course.points}`;

      box.appendChild(title);
      box.appendChild(time);
      box.appendChild(points);
      coursesContainer.appendChild(box);
    });
  }
});

