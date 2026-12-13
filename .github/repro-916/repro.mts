// The reporter's script from issue #916, run against the packed build.
import { typeboxResolver } from '@hookform/resolvers/typebox';
import { createFormControl } from 'react-hook-form';
import { Type } from 'typebox';
import { Compile } from 'typebox/compile';
import { Value } from 'typebox/value';

const schema = Type.Object({
  id: Type.Codec(Type.Number()).Decode(String).Encode(Number),
});
const input = { id: 3 };

console.log('TypeBox', Value.Decode(schema, input));
for (const target of [schema, Compile(schema)]) {
  const form = createFormControl({ defaultValues: input, resolver: typeboxResolver(target) });
  await form.handleSubmit(({ id }) => {
    const decoded: string = id;
    console.log('submit', decoded, typeof decoded);
  })();
}
