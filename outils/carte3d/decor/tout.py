import pickle,sys; from apprend import *
def predit(M,k,cache={}):
    I=IMG[k]; C=np.zeros((2048,2048),np.float32); Rr=C.copy(); B=C.copy()
    for j in range(0,2048,256): # par bandes, avec une marge, pour tenir en mémoire
        y0,y1=max(0,j-32),min(2048,j+288); X=traits(I[y0:y1])[j-y0:j-y0+256]
        for q in range(0,256,64):
            b=X[q:q+64].reshape(-1,X.shape[2]); C[j+q:j+q+64]=M[0].predict(b,num_threads=2).reshape(-1,2048); Rr[j+q:j+q+64]=M[1].predict(b,num_threads=2).reshape(-1,2048); B[j+q:j+q+64]=M[2].predict(b,num_threads=2).reshape(-1,2048)
    return C,Rr,B
if __name__=='__main__':
    M=entraine(range(len(N)),[(1,1,1),(.85,.92,1.08),(1.18,1.06,.92)],260); pickle.dump(M,open('/tmp/mod.pkl','wb'))
    for k in ('br','oasis'): C,Rr,B=predit(M,k); np.savez_compressed(f'/tmp/dec_{k}.npz',C=C.astype(np.float16),R=Rr.astype(np.float16),B=B.astype(np.float16)); print(k,len(sommets(C,Rr,.25)),(B>.5).mean(),flush=True)
