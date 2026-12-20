import { notFound } from nextnavigation;
import { systemRegistry } from @libsystemsregistry;
import { CharacterForm } from @componentsCharacterForm;

export default function NewCharacterPage({
  params,
} {
  params { systemId string };
}) {
  const system = systemRegistry.get(params.systemId);
  if (!system) return notFound();
  return (
    div
      h1 className=text-2xl font-bold mb-6
        Novo personagem — {system.name}
      h1
      CharacterForm system={system} 
    div
  );
}
