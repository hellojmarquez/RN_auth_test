import { create } from 'zustand';
type MODAL = {
	front: string;
	back: string;
	details: Record<string, unknown>;
};

type CategoriesState = {
	data: MODAL[];
	modalLoading: boolean;
	modalError: string | null;
	addCategory: (MODAL: MODAL) => void;
};
const useCategoriesStore = create<CategoriesState>()(set => ({
	data: [],
	modalLoading: false,
	modalError: null,
	addCategory: category => set(state => ({ data: [...state.data, category] })),
}));

export default useCategoriesStore;
