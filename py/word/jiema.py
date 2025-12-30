import random
class Mainhuman :
    name = None
    age = None
    sex = None
    bodynum = None
    iq = random.randint(50,100)
    eq = random.randint(50,120)
    def __init__(self,name,age):
        self.name = name
        self.age = age
class Home:
    homename = None
    num1 = None
    helpthing = None
    def __init__(self,homename):
        self.homename = homename
    def havesomthing(self,homename,helpthing):
        print(f"你出生在{self.homename}")
        print(self.helpthing)
class Thing:
    tingname = None
    def __init__(self,tingname):
        self.tingname = tingname
class Goodhome(Home):
    homename = "富家子弟"
    helpthing = "优渥的教育资源和良好的家庭情况，出生在这里你就偷着乐吧。家里虽然偶尔有争吵但仍然幸福。"
class Normalhome(Home):
    homename = "普通家庭"
    helpthing = "家庭虽然给不了你很好的资源，但你生活的还不错，家里虽有争吵但无伤大雅"
class Poorhone(Home):
    homename ="贫穷家庭"
    helpthing = ""
