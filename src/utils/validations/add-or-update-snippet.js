import vine from "@vinejs/vine";

const schema = vine.object({
  title: vine.string().minLength(6).trim(),

  code: vine.string().minLength(3),
});

const validator = vine.compile(schema);
export default validator;
