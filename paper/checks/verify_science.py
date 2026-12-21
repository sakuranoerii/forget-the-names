"""Small independent checks on the stated examples and the H24 rank bootstrap.
Requires NumPy and SciPy. Rounding at machine precision varies with platform.
No LLM or historical answer texts are used.
"""
from pathlib import Path
import csv
import json
import math
import numpy as np
from scipy.linalg import expm
from scipy.integrate import quad
from scipy.special import ndtr

if not __debug__:
    raise RuntimeError("Run without -O")

def tide():
    rng=np.random.default_rng(1201)
    u=rng.normal(size=(1000,2,3))
    u/=np.linalg.norm(u,axis=-1,keepdims=True)
    k=rng.uniform(0.001,4,(1000,2))
    tensors=k[:,:,None,None]*(3*u[...,None]*u[...,None,:]-np.eye(3))
    obs=-np.linalg.eigvalsh(tensors[:,0]-tensors[:,1])[:,1]
    residual=float(np.max(np.abs(obs-(k[:,0]-k[:,1]))))
    assert residual<1.e-12
    E=np.arange(65536)*2*np.pi/65536
    rows=[]
    for e in (0.001,0.01,0.02,0.1,0.3,0.6,0.8):
        weight=1-e*np.cos(E)
        q=weight**(-3)+2.1
        mean=np.average(q,weights=weight)
        L=(q.max()-mean)/(mean-q.min())
        ehat=(L**(2/3)-1)/(L**(2/3)+1)
        assert abs(mean-2.1-(1-e*e)**(-1.5))<1.e-10
        assert abs(ehat-e)<1.e-10
        rows.append([e,float(ehat)])
    rho=.01
    station=(1-rho)**(-3)-(1+rho)**(-3)
    assert abs(station-0.06002)<1.e-7
    return {'identity_max_error':residual,'eccentricity_and_estimate':rows,
            'station_range_over_C':station}

def ring():
    I=np.eye(4)
    qs=[-8*I+(8+d)/2*np.roll(I,1,axis=1)+(8-d)/2*np.roll(I,-1,axis=1)
        for d in (0,2*np.pi,-2*np.pi)]
    worst=max(float(np.max(abs(expm(j*q)-expm(j*qs[0])))) for j in [1,2,3] for q in qs)
    assert worst<1.e-12
    # Average the signed neighbor code over a uniform sub-bin offset.
    # For z in [n,n+1], the offset produces n or n+1 net bin steps.
    h=1/32
    mu=4*h
    sigma=math.sqrt(2*h)
    code=[0,1,0,-1]
    def integrand(z,n):
        p=math.exp(-0.5*((z-mu)/sigma)**2)/(sigma*math.sqrt(2*math.pi))
        return p*((n+1-z)*code[n%4]+(z-n)*code[(n+1)%4])
    A=sum(quad(integrand,n,n+1,args=(n,),epsabs=1.e-14)[0] for n in range(-10,10))
    assert ndtr((-10-mu)/sigma)+ndtr((mu-10)/sigma)<1.e-15
    assert abs(A/(4*h)-.999769)<1.e-6
    return {'integer_lag_matrix_max_diff':worst,'diffusion_A':A,'diffusion_turns_per_second':A/(4*h)}

def intervals():
    table=Path(__file__).resolve().parents[1]/'data'/'h24_ranks.csv'
    with table.open(encoding='utf-8',newline='') as f:
        vals={(int(r['question']),r['arm']):(float(r['rank_1'])+float(r['rank_2']))/2
              for r in csv.DictReader(f) if r['pool']=='final'}
    out={}
    for a,b in [('2.3.2','direct'),('deletion','2.3.2')]:
        d=[vals[i,b]-vals[i,a] for i in range(1,25)]
        u=np.random.default_rng(12182026).choice(d,size=(50000,24),replace=True).mean(axis=1)
        out[a+'_vs_'+b]=np.percentile(u,[2.5,97.5]).round(4).tolist()
    assert out=={'2.3.2_vs_direct':[-.4688,1.7604],'deletion_vs_2.3.2':[.1562,1.8229]}
    return out

print(json.dumps({'TIDE':tide(),'RING':ring(),
                  'SURVEY':{'two_bernoulli':1-(1-.25)**2,'poisson':1-math.exp(-.5)},
                  'H24_rank_advantage_bootstrap':intervals()},indent=2))
