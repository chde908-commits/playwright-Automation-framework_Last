const{test,expect}=require('../fixtures/logInFixture');

test('test 4  from loginfixture',async ({loggedInMemberUser})=>{
    await loggedInMemberUser.reload();
    await loggedInMemberUser.waitForTimeout(3000);
    expect(loggedInMemberUser.url()).toContain("dashboard");
})
