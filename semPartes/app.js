
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const letra = `Turn it up loud
Hahaha, hahaha (hey, man)
You a little sucker for love, Pac (I can't lie)
Word up (I'ma sucker for love), hahahahaha

I should've seen you was trouble right from the start
Taught me so many lessons
How not to mess with broken hearts, so many questions
When this began, we was the perfect match, perhaps
We had some problems, but we workin' at it, and now
The arguments are gettin' loud, I wanna stay
But I can't help from walkin' out, just throw it away
Just take my hand and understand, if you could see
I never planned to be your man, it just wasn't me
But now I'm searchin' for commitment in other arms
I wanna shelter you from harm, don't be alarmed
Your attitude was the cause, you got me stressin'
Soon as I open up the door, with your jealous questions
Like, where can I be? You're killin' me with your jealousy
Now my ambition's to be free, I can't breathe
'Cause soon as I leave, it's like a trap
I hear you callin' me to come back, I'ma sucker for love

What you won't do (hahahaha)
Do for love? (That's right, a sucker for love)
You tried everything, but you don't give up
What you won't do (a sucker for love) (you won't do)
Do for love? (Do for love)
You tried everything, but you don't give up (don't give up)

Just when I thought I broke away and I'm feelin' happy
You tried to trap me, said you're pregnant and guess who the daddy?
Don't wanna fall for it
But in this case, what could I do?
So now I'm back
To makin' promises to you, tryna keep it true
What if I'm wrong? A trick to keep me holdin' on
Tryna be strong and, in the process, keep you goin'
I'm 'bout to lose my composure, I'm gettin' close
To packin' up and leavin' notes and gettin' ghost (oh)
Tell me who knows a peaceful place where I can go
To clear my head, I'm feelin' low, losin' control
My heart is sayin': Leave
Oh, what a tangled web we weave
When we conspire to conceive and now
You gettin' calls at the house, guess you cheatin'
That's all I need to hear 'cause I'm leavin', I'm out the door (ooh)
Never no more you will see me, this is the end
'Cause now I know you've been cheatin', I'ma sucker for love

What you won't do
Do for love? (Damn)
(A sucker for love) you tried everything, but you don't give up (don't give up)
What you won't do (a sucker for love) (baby) (do for love)
Do for love? (Oh, yeah) (a sucker for love)
You tried everything, but you don't give up (oh, baby)

Now he left you with scars, tears on your pillow and you still stay
As you sit and pray, hopin' the beatings will go away
It wasn't always a hit-and-run relationship
It used to be love, happiness and companionship
Remember when I treated you good?
I moved you up to the hills, out the ills of the ghetto hood
Me and you, a happy home, when it was on
I had a love to call my own (ooh)
I should've seen you was trouble, but I was lost, trapped in your eyes
Preoccupied with gettin' tossed, no need to lie
You had a man and I knew it, you told me
Don't worry 'bout it, we can do it, now I'm under pressure
Make a decision 'cause I'm waitin', when I'm alone
I'm on the phone havin' secret conversations, huh
I wanna take your misery, replace it with happiness
But I need your faith in me, I'ma sucker for love

What you won't do (oh)
Do for love? (What you won't do for love?) (A sucker for love)
You tried everything (every little thing), but you don't give up (that ain't right) (I'ma sucker for love)
(Yeah) what you won't do (you won't do) (do for love)
Do for love? (I'm really, baby)
You tried everything, but you don't give up (no)

What you won't do (I'ma sucker for love)
(You won't do) do for love? (Do for love, yeah) (do for love)
You tried everything (oh), but you don't give up (oh)
(A sucker for love) what you won't do (do for love)
(Oh, no) do for love? (Oh, no) (a sucker for love)
You tried everything, but you don't give up (oh)

What you won't do? (Do for love) (do)
You tried everything (every little thing, baby), but you don't give up (no)
What you won't do? (Do for love) (no, no, no)
You tried everything (do for love), but you don't give up

Do for love (yeah, baby, yeah)
Do for love`


let vetorEstrofes = letra.split(/\s+/);
let vetorNovo = [];
let acumulador = "";

vetorEstrofes.forEach(element => {
    acumulador += (acumulador ? " " : "") + element;

    if (acumulador.split(" ").length === 6) {
        vetorNovo.push(acumulador);
        acumulador = "";
    }
});

if (acumulador) {
    vetorNovo.push(acumulador);
}

async function imprimir(vetor) {
    for (const elemento of vetor) {
        console.log(elemento);
        await sleep(3000);
    }
}

imprimir(vetorNovo);


