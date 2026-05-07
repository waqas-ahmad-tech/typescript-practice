// Syntax: function naam<Placeholder>(parameter: Placeholder): ReturnType
function wrapInArray<T>(item:T): T[]{
    return [item];
}
wrapInArray("masala");
wrapInArray(442);
function pair<A, B>(a: A, b: B): [A, B]{
    return [a, b]
}

pair("masala", 20)
pair("masala", {flavor: "Ginger"})