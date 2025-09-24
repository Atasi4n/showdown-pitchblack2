// Función de validación común
function validatePitchBlackSet(set: any, format: any) {
    const species = Dex.mod(format.mod).species.get(set.species);
    if (!species) return [`${set.species} doesn't exist in ${format.mod}`];

    // Validar habilidad
    //if (set.ability && !Object.values(species.abilities || {}).includes(set.ability)) {
    //    return [`${set.species} can't have the ability ${set.ability}`];
    //}

    // Deshabilitar EVs
    if (set.evs) set.evs = {hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0};
}

// Formatos
export const Formats: import('../sim/dex-formats').FormatList = [
	{ section: "PitchBlack Mod" },
    {
        name: "[Gen 5 PitchBlack] Singles",
        desc: "Todos los Pokémon pueden usar cualquier movimiento disponible en el mod pitchblack2. EVs deshabilitados.",
        mod: 'pitchblack2',
        ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Sleep Clause Mod', 'Adjust Level = 50', 'Open Team Sheets'],
        banlist: [],
        onValidateSet: validatePitchBlackSet,
    },
    {
        name: "[Gen 5 PitchBlack] Doubles",
        desc: "Formato doble. Todos los Pokémon pueden usar cualquier movimiento disponible en el mod pitchblack2. EVs deshabilitados.",
        mod: 'pitchblack2',
        gameType: 'doubles',
        ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', "Sleep Clause Mod", 'Adjust Level = 50', 'Open Team Sheets'],
        banlist: [],
        onValidateSet: validatePitchBlackSet,
    },
    {
        name: "[Gen 5 PitchBlack] 4v4 Doubles",
        desc: "Formato VGC, Todos los Pokémon pueden usar cualquier movimiento disponible en el mod pitchblack2. EVs deshabilitados.",
        mod: 'pitchblack2',
        gameType: 'doubles',
        ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Endless Battle Clause', 'Picked Team Size = 4', 'Adjust Level = 50', 'Open Team Sheets'],
        banlist: [],
        onValidateSet: validatePitchBlackSet,
    },
];
