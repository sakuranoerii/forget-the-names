"""Read the three extra sets of coded assessments. Python 3 standard library only."""
from pathlib import Path
from collections import Counter
import csv, json, sys

if not __debug__:
    sys.exit('Run without -O')
base=Path(__file__).resolve().parent
def load(n):
    with (base/(n+'.csv')).open(encoding='utf-8',newline='') as f:
        return list(csv.DictReader(f))
s=load('s08')
assert len(s)==20 and len({(a['batch'],a['question_in_batch'],a['reader']) for a in s})==20
s=[a for a in s if a['pilot']=='0']
assert len(s)==16 and {a['reader'] for a in s}=={'alpha','beta'}
arms=['230','231','232','technical']
def selected(a,k):
    return int(a['selected_'+k])
assert all(sum(selected(a,k) for k in arms)>=1 for a in s)
mentioned={k:sum(selected(a,k) for a in s) for k in arms}
sole={k:sum(selected(a,k) for a in s if sum(selected(a,n) for n in arms)==1) for k in arms}
question_counts=Counter((a['batch'],a['question_in_batch']) for a in s if selected(a,'232'))
assert list(mentioned.values())==[4,6,11,4] and sole['232']==3 and list(question_counts.values()).count(2)==5
out=dict(S08=dict(eligible_ballots=len(s),mentions=mentioned,sole=sole,both_232=5))
r=load('h09')
c=['question_and_action','additional_discrimination','quantitative_result','scope_of_revision']
def keys(rs,labels,n):
    assert len(rs)==len(labels)*n*2
    assert {(int(t['question']),int(t['reader']),t['arm']) for t in rs}=={(i,j,k) for i in range(1,n+1) for j in (1,2) for k in labels}
keys(r,'NSRTJX',9)
out['H09']={}
for k in 'NSRTJX':
    u=[a for a in r if a['arm']==k]
    chosen=[t for t in u if int(t['nominated'])]
    out['H09'][k]=dict(criterion_hits=sum(int(a[l]) for a in u for l in c),nominations=len(chosen),questions_nominated=len({t['question'] for t in chosen}))
assert [list(d.values()) for d in out['H09'].values()]==[[70,0,0],[72,7,4],[72,4,3],[72,3,2],[71,3,2],[70,1,1]]
r=load('h06')
keys(r,'ABCDHPUN',6)
out['H06']={}
for k in 'ABCDHPUN':
    u=[a for a in r if a['arm']==k]
    out['H06'][k]=dict(score=sum(int(a['score']) for a in u),votes=sum(int(a['preferred']) for a in u))
assert [list(d.values()) for d in out['H06'].values()]==[[36,6],[35,0],[34,2],[36,0],[35,0],[36,2],[34,2],[31,0]]
assert sum(int(a['score'])==3 for a in r)==85
assert all([a['arm'] for a in r if int(a['question'])==q and int(a['preferred'])]==[k,k] for q,k in enumerate('UPAACA',1))
print(json.dumps(out,ensure_ascii=False,indent=2))
