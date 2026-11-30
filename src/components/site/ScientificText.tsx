import { Fragment } from "react";
const species =
  /(Cruziohyla calcarifer|Agalychnis spurrelli|Boana picturata|Leishmania mexicana|Plasmodium falciparum|Trypanosoma cruzi|Mycobacterium tuberculosis|Pourouma cecropiifolia|Mauritia flexuosa|Escherichia coli|Staphylococcus aureus|Candida albicans|E\. coli|S\. aureus|C\. albicans)/g;
export function ScientificText({ text }: { text: string }) {
  return (
    <>
      {text
        .split(species)
        .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}
