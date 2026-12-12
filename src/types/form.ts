export type TextField = {
  id: string; type: "text"; label: string; placeholder?: string;
  required?: boolean; minLength?: number; maxLength?: number;
};
export type SelectField = {
  id: string; type: "select"; label: string; placeholder?: string;
  required?: boolean; options: string[];
};
export type CheckboxField = {
  id: string; type: "checkbox"; label: string; required?: boolean;
};
export type FormField = TextField | SelectField | CheckboxField;
export type FormSchema = { title: string; description?: string; fields: FormField[] };
export type FormValues = Record<string, string | boolean>;
