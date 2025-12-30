import React, {
  createContext,
  Dispatch,
  ReactElement,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from 'react';

type AuthContextType = {
  user: { [key: string]: any } | null;
  setUser: Dispatch<SetStateAction<{ [key: string]: any } | null>>;
};

type WorksContextType = {
  works: { [key: string]: any } | null;
  setWorks: Dispatch<SetStateAction<{ [key: string]: any } | null>>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const WorksContext = createContext<WorksContextType | undefined>(undefined);

function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

function useWorks(): WorksContextType {
  const context = useContext(WorksContext);
  if (!context) {
    throw new Error('useWorks must be used within a WorksProvider');
  }
  return context;
}

const AuthProvider = (props: { children: ReactNode }): ReactElement => {
  const [user, setUser] = useState<{ [key: string]: any } | null>(null);

  return (
    <AuthContext.Provider
      {...props}
      value={{ user, setUser }}
    />
  );
};

const WorksProvider = (props: { children: ReactNode }): ReactElement => {
  const [works, setWorks] = useState<{ [key: string]: any } | null>(null);

  return (
    <WorksContext.Provider
      {...props}
      value={{ works, setWorks }}
    >
      {props.children}
    </WorksContext.Provider>
  );
};

export { AuthProvider, WorksProvider, useAuth, useWorks };
