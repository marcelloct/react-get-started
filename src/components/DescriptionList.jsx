const list = {
  tea: {
    part: "leaf",
    caffeine: "15–70 mg/cup",
    age: "4,000+ years",
  },
  coffee: {
    part: "bean",
    caffeine: "80–185 mg/cup",
    age: "1,000+ years",
  },
};

const DescriptionList = ({ name }) => {
  const info = list[name];
  return (
    <dl>
      <dt>Part of plant</dt>
      <dd>{info.part}</dd>
      <dt>Caffeine content</dt>
      <dd>{info.caffeine}</dd>
      <dt>Age</dt>
      <dd>{info.age}</dd>
    </dl>
  );
};

export default DescriptionList;
