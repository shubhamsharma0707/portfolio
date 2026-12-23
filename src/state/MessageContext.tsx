import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { createMessageState, messageReducer, type MessageAction, type MessageState } from './message';
import type { StationId } from './stations';

const MessageContext = createContext<{ state: MessageState; dispatch: Dispatch<MessageAction> } | null>(null);

export function MessageProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(messageReducer, undefined, () => createMessageState());
  return <MessageContext.Provider value={{ state, dispatch }}>{children}</MessageContext.Provider>;
}

export function useMessage() {
  const context = useContext(MessageContext);
  if (!context) throw new Error('MessageProvider is required');
  return context;
}

export function useStationInput(station: StationId) {
  const { state } = useMessage();
  return state.log.find(entry => entry.station === station)?.input ?? state.current;
}
