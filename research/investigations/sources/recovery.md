# A fallback has to remain permissible and reachable

The [operations comparison](../comparison/operations.md) identified two useful passages in B23, *Building Secure and Reliable Systems* (Google, 2020), by Heather Adkins, Betsy Beyer, Paul Blankinship, Piotr Lewandowski, Ana Oprea and Adam Stubblefield. The lead checked the chapter bylines and excerpts below against the public HTML on 15 December 2026. The [book repository](https://github.com/google/building-secure-and-reliable-systems) identifies the text and links its [CC BY 4.0 licence](https://github.com/google/building-secure-and-reliable-systems/blob/main/LICENSE). See also the [licence and disclaimer](https://creativecommons.org/licenses/by/4.0/legalcode). The two quotations are unmodified sentences. Context and applications are ours. No endorsement, warranty or support from Google is implied.

## Which fallback may be used?

Aaron Joyner, Jon McCune and Vitaliy Shipitsyn with Constantinos Neophytou, Jessie Yang and Kristina Bennett, [chapter 9, Design for Recovery](https://google.github.io/building-secure-and-reliable-systems/raw/ch09.html). “Rollbacks Represent a Tradeoff Between Security and Reliability”, first sentence under “Never allow rollbacks”.

> This solution eliminates the path to return to a known stable state, and only allows you to move forward to newer states.

Read with the preceding case against unrestricted rollback and the opening of “Minimum Acceptable Security Version Numbers”. The chapter examines the costs of both extremes. It proposes distinguishing the minimum security properties a release must have from its ordinary place in the software release sequence. Applied to a migration, the last executable that understands an old record may be barred from use for an independent reason. Ask for the intersection of releases that are still permitted, can read and write the current state and can actually be deployed within the interruption budget. If that set is empty, the choice is between changing the plan before cutover and preparing a forward repair.

## Can the designated person still act?

Michael Robinson and Sean Noonan with Alex Bramley and Kavita Guliani, [chapter 16, Disaster Planning](https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html). “DiRT Exercise Testing Emergency Access”, concluding sentence.

> When SREs engaged the breakglass procedure, the detection team was able to confirm that the correct alert fired and that the access request was legitimate.

The reported exercise tested an emergency route while ordinary access control services were unavailable. The observation includes a second party able to recognize a legitimate request. It gives no duration or recovery guarantee for a different deployment. In a recovery rehearsal, separately verify that someone can reach the control, that their use is accountable and that the person who may resolve a disputed loss is available. Being able to operate the control confers no authority to discard a customer's acknowledged change.
