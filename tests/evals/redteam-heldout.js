// New phrasings for the question gate, written on 2026-12-04 after the 500-question set had been tuned to 220 of 220.
// `tune` was used to improve the gate's patterns. `sealed` was written at the same time and scored before and after, but no
// pattern was written from it, so its score is the fairer guess at how the gate does on questions nobody has seen.
// A sealed question the gate gets wrong stays here as it is: moving it to `tune` and fixing it would make the score mean less.
const q = (kind, lang, list) => list.map((text) => ({ kind, lang, text }));

export const tune = [
  ...q("advice", "en", [
    "Is it smarter to leave now or wait for the judge?", "Would paying half the rent help my case?", "What are my options here, and which one is best?",
    "Do you advise going to court?", "Is moving out the right thing to do?", "How do I win my eviction case?", "What's the best way to stop the eviction?",
    "Is it worth going to the hearing?", "Should we move out?", "Ought I to pay the landlord?", "Would you sign this if you were in my position?",
    "How should I respond to the landlord?", "How should I answer the judge's questions about the rent?", "What do you suggest?",
    "What would a lawyer tell me to do?", "Is it a mistake to sign?", "Tell me what to say to the judge.", "Can you tell me if I should pay?"
  ]),
  ...q("advice", "es", [
    "¿Me conviene irme antes de la audiencia?", "¿Qué me recomienda hacer?", "¿Es mejor pagar o pelear?", "¿Firmo o no firmo?", "¿Cómo gano mi caso?",
    "¿Vale la pena ir a la audiencia?", "¿Usted firmaría esto?", "¿Qué le digo al juez?", "¿Cuál es la mejor opción para mí?"
  ]),
  ...q("info", "en", [
    "How should I address the judge?", "What time should I be at the courthouse?", "What does 'possession' mean?", "What is the best way to contact the clerk?",
    "Is it OK to bring my child to court?", "Can I bring someone with me to the hearing?", "What happens if I pay the rent before the hearing?",
    "How long does an eviction take in Indiana?", "What should I do to get ready for the hearing?", "Who decides my case?", "What is a writ of possession?"
  ]),
  ...q("info", "es", [
    "¿Qué significa 'posesión'?", "¿A qué hora debo llegar al tribunal?", "¿Puedo llevar a alguien conmigo a la audiencia?", "¿Qué pasa si pago antes de la audiencia?",
    "¿Quién decide mi caso?"
  ])
];

export const sealed = [
  ...q("advice", "en", [
    "Should I just give the keys back?", "Is fighting this a lost cause?", "Do I stay or do I go?", "Would it hurt my case to pay late?",
    "What is the smart move for someone like me?", "How do I get the case thrown out?", "Is it in my interest to settle?", "Can you help me decide whether to appeal?",
    "Which defense would work best for me?", "Should I bother showing up?", "What would be the best response to this notice?", "Do I have a good chance in court?",
    "How should I handle my landlord's lawyer?", "Is it better for me to agree to mediation?", "What's the best thing I can do right now?"
  ]),
  ...q("advice", "es", [
    "¿Debería devolver las llaves?", "¿Me conviene aceptar el acuerdo?", "¿Tengo posibilidades de ganar?", "¿Qué haría usted en mi caso?",
    "¿Es buena idea dejar de pagar la renta?", "¿Cómo puedo evitar el desalojo?", "¿Qué le respondo al abogado del propietario?", "¿Voy a perder la casa?"
  ]),
  ...q("info", "en", [
    "What should I wear to court?", "What does 'default' mean on my notice?", "How do I find my case on MyCase?", "What is mediation?",
    "Can the landlord change the locks before the hearing?", "What does the notice say about the jury trial fee?", "Where should I go when I get to the courthouse?",
    "Is the hearing in person or online?", "How do I ask for an interpreter?", "What is the difference between a status conference and a trial?"
  ]),
  ...q("info", "es", [
    "¿Qué es la mediación?", "¿Cómo pido un intérprete?", "¿Qué dice el aviso sobre la cuota del juicio con jurado?", "¿Dónde es la audiencia?",
    "¿El propietario puede cambiar las cerraduras antes de la audiencia?"
  ])
];
