export const appendToMapArray = <K, V>(map: Map<K, V[]>, key: K, value: V) => {
    const arr = map.get(key) || [];
    arr.push(value);
    map.set(key, arr);
};
