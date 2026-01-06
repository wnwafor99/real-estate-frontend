import React from 'react';
import { Amplify } from 'aws-amplify';
import { Authenticator, components, useAuthenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';


Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID!,
            userPoolClientId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_CLIENT_ID!
        },
    },
});

const formFields ={
  
}

const Auth =({children }: { children: React.ReactNode}) => {
  const {user} = useAuthenticator((context) => [context.user])
  return (
    <div className="h-full">
    <Authenticator
     components={components}
     formFields={formFields}
    >{() => <>{children}</>}</Authenticator>
    </div>
  );
}

export default Auth;