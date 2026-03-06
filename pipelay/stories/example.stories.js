export default {
  title: "Example/Box",
};

const Template = () => `
  <div style="padding: 2rem; background: #111; color: #fff;">
    <h1>Storybook работает</h1>
    <p>Это простой пример истории на чистом HTML/CSS.</p>
  </div>
`;

export const Default = {
  render: Template,
};

