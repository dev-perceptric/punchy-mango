type Picked = { canceled: boolean; assets: { uri: string; width: number; height: number; mimeType?: string }[] | null };
/** Nothing is picked until a test says what. */
export const launchImageLibraryAsync = jest.fn(async (_: object): Promise<Picked> => ({ canceled: true, assets: null }));
